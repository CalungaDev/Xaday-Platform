import { Module } from '@nestjs/common';
import { RecordManualPaymentLedgerUseCase } from './application/record-manual-payment-ledger.usecase';

@Module({
  providers: [RecordManualPaymentLedgerUseCase],
  exports: [RecordManualPaymentLedgerUseCase]
})
export class LedgerModule {}
