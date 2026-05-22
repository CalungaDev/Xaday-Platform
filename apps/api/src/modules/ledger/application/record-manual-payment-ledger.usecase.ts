import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../shared/prisma/prisma.service';

@Injectable()
export class RecordManualPaymentLedgerUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(input: { paymentId: string; orderId: string; amountMinor: bigint; idempotencyKey: string }) {
    const clearing = await this.upsertAccount('CUSTOMER_CASH_IN', 'Customer Cash In');
    const liability = await this.upsertAccount('CUSTOMER_ORDER_LIABILITY', 'Customer Order Liability');
    const journalId = `manual-payment:${input.paymentId}`;

    await this.prisma.ledgerEntry.createMany({
      data: [
        {
          accountId: clearing.id,
          direction: 'DEBIT',
          amountMinor: input.amountMinor,
          referenceType: 'Payment',
          referenceId: input.paymentId,
          journalId,
          idempotencyKey: `${input.idempotencyKey}:debit`
        },
        {
          accountId: liability.id,
          direction: 'CREDIT',
          amountMinor: input.amountMinor,
          referenceType: 'Order',
          referenceId: input.orderId,
          journalId,
          idempotencyKey: `${input.idempotencyKey}:credit`
        }
      ]
    });
  }

  private async upsertAccount(code: string, name: string) {
    return this.prisma.ledgerAccount.upsert({
      where: { code },
      update: {},
      create: { code, name }
    });
  }
}
