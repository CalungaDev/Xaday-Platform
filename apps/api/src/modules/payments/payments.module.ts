import { Module } from '@nestjs/common';
import { AuditService } from '../../shared/application/audit.service';
import { OutboxService } from '../../shared/application/outbox.service';
import { LedgerModule } from '../ledger/ledger.module';
import { PoolingModule } from '../pooling/pooling.module';
import { ReviewPaymentProofUseCase } from './application/review-payment-proof.usecase';
import { SubmitPaymentProofUseCase } from './application/submit-payment-proof.usecase';
import { PaymentsController } from './payments.controller';

@Module({
  imports: [PoolingModule, LedgerModule],
  controllers: [PaymentsController],
  providers: [SubmitPaymentProofUseCase, ReviewPaymentProofUseCase, AuditService, OutboxService]
})
export class PaymentsModule {}
