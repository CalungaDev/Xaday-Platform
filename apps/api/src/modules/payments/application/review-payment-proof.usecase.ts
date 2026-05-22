import { Injectable } from '@nestjs/common';
import { PaymentConfirmationSource, PaymentStatus } from '@xaday/shared';
import { PrismaService } from '../../../shared/prisma/prisma.service';
import { AuditService } from '../../../shared/application/audit.service';
import { OutboxService } from '../../../shared/application/outbox.service';
import { RegisterPaidDemandUseCase } from '../../pooling/application/register-paid-demand.usecase';
import { RecordManualPaymentLedgerUseCase } from '../../ledger/application/record-manual-payment-ledger.usecase';

export type ReviewPaymentInput = {
  paymentId: string;
  operatorId: string;
  decision: 'APPROVE' | 'REJECT';
  reason?: string;
  idempotencyKey: string;
};

@Injectable()
export class ReviewPaymentProofUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly outbox: OutboxService,
    private readonly registerPaidDemand: RegisterPaidDemandUseCase,
    private readonly recordLedger: RecordManualPaymentLedgerUseCase
  ) {}

  async execute(input: ReviewPaymentInput) {
    const payment = await this.prisma.payment.findUniqueOrThrow({
      where: { id: input.paymentId },
      include: { order: { include: { items: true } } }
    });

    if (payment.status !== PaymentStatus.PROOF_SUBMITTED && payment.status !== PaymentStatus.UNDER_REVIEW) {
      throw new Error('Payment proof is not reviewable');
    }

    if (input.decision === 'REJECT') {
      const rejected = await this.prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: PaymentStatus.REJECTED,
          reviewedBy: input.operatorId,
          reviewedAt: new Date(),
          rejectionReason: input.reason
        }
      });

      await this.audit.record({
        actorType: 'OPERATOR',
        actorId: input.operatorId,
        action: 'payment.rejected',
        entityType: 'Payment',
        entityId: payment.id,
        reason: input.reason,
        nextState: { status: rejected.status }
      });

      return rejected;
    }

    const confirmed = await this.prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: PaymentStatus.CONFIRMED,
        confirmationSource: PaymentConfirmationSource.MANUAL_REVIEW,
        reviewedBy: input.operatorId,
        reviewedAt: new Date(),
        confirmedAt: new Date(),
        idempotencyKey: input.idempotencyKey
      }
    });

    await this.prisma.order.update({ where: { id: payment.orderId }, data: { status: 'PAID' } });
    const totalQuantity = payment.order.items.reduce((sum, item) => sum + item.quantity, 0);
    await this.registerPaidDemand.execute(payment.order.batchId, totalQuantity);
    await this.recordLedger.execute({
      paymentId: payment.id,
      orderId: payment.orderId,
      amountMinor: payment.amountMinor,
      idempotencyKey: input.idempotencyKey
    });

    await this.audit.record({
      actorType: 'OPERATOR',
      actorId: input.operatorId,
      action: 'payment.confirmed',
      entityType: 'Payment',
      entityId: payment.id,
      nextState: { status: confirmed.status }
    });

    await this.outbox.publish({
      eventType: 'payment.confirmed',
      aggregateType: 'Payment',
      aggregateId: payment.id,
      payload: { paymentId: payment.id, orderId: payment.orderId, source: PaymentConfirmationSource.MANUAL_REVIEW },
      occurredAt: new Date()
    });

    return confirmed;
  }
}
