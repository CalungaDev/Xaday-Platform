import { Injectable } from '@nestjs/common';
import { PaymentStatus } from '@xaday/shared';
import { PrismaService } from '../../../shared/prisma/prisma.service';
import { AuditService } from '../../../shared/application/audit.service';
import { OutboxService } from '../../../shared/application/outbox.service';

export type SubmitPaymentProofInput = {
  paymentId: string;
  proofFileUrl: string;
  customerReference: string;
  amountMinor: bigint;
  actorId?: string;
};

@Injectable()
export class SubmitPaymentProofUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly outbox: OutboxService
  ) {}

  async execute(input: SubmitPaymentProofInput) {
    const payment = await this.prisma.payment.update({
      where: { id: input.paymentId },
      data: {
        status: PaymentStatus.PROOF_SUBMITTED,
        proofFileUrl: input.proofFileUrl,
        customerReference: input.customerReference,
        amountMinor: input.amountMinor
      }
    });

    await this.prisma.order.update({
      where: { id: payment.orderId },
      data: { status: 'PROOF_SUBMITTED' }
    });

    await this.audit.record({
      actorType: 'USER',
      actorId: input.actorId,
      action: 'payment.proof_submitted',
      entityType: 'Payment',
      entityId: payment.id,
      nextState: { status: payment.status }
    });

    await this.outbox.publish({
      eventType: 'payment.proof_submitted',
      aggregateType: 'Payment',
      aggregateId: payment.id,
      payload: { paymentId: payment.id, orderId: payment.orderId },
      occurredAt: new Date()
    });

    return payment;
  }
}
