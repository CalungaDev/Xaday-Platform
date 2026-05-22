import { Injectable } from '@nestjs/common';
import { BatchStatus } from '@xaday/shared';
import { PrismaService } from '../../../shared/prisma/prisma.service';
import { OutboxService } from '../../../shared/application/outbox.service';
import { BatchAggregate } from '../domain/batch.aggregate';

@Injectable()
export class RegisterPaidDemandUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly outbox: OutboxService
  ) {}

  async execute(batchId: string, quantity: number) {
    const batch = await this.prisma.batch.findUniqueOrThrow({ where: { id: batchId } });
    const aggregate = BatchAggregate.from({
      id: batch.id,
      status: batch.status as BatchStatus,
      minThreshold: batch.minThreshold,
      softQuantity: batch.softQuantity,
      confirmedQuantity: batch.confirmedQuantity,
      closeAt: batch.closeAt
    });

    const thresholdReached = aggregate.registerPaidDemand(quantity);
    const next = aggregate.snapshot();

    await this.prisma.batch.update({
      where: { id: batchId },
      data: {
        confirmedQuantity: next.confirmedQuantity,
        status: next.status
      }
    });

    if (thresholdReached) {
      await this.outbox.publish({
        eventType: 'batch.threshold_reached',
        aggregateType: 'Batch',
        aggregateId: batchId,
        payload: { batchId, confirmedQuantity: next.confirmedQuantity, minThreshold: next.minThreshold },
        occurredAt: new Date()
      });
    }
  }
}
