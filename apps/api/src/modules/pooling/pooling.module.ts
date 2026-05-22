import { Module } from '@nestjs/common';
import { OutboxService } from '../../shared/application/outbox.service';
import { CreateBatchUseCase } from './application/create-batch.usecase';
import { RegisterPaidDemandUseCase } from './application/register-paid-demand.usecase';
import { PoolingController } from './pooling.controller';

@Module({
  controllers: [PoolingController],
  providers: [OutboxService, CreateBatchUseCase, RegisterPaidDemandUseCase],
  exports: [RegisterPaidDemandUseCase]
})
export class PoolingModule {}
