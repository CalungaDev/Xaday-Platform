import { Module } from '@nestjs/common';
import { AuditService } from '../../shared/application/audit.service';
import { OutboxService } from '../../shared/application/outbox.service';
import { CreateOrderUseCase } from './application/create-order.usecase';
import { OrderingController } from './ordering.controller';

@Module({
  controllers: [OrderingController],
  providers: [CreateOrderUseCase, OutboxService, AuditService]
})
export class OrderingModule {}
