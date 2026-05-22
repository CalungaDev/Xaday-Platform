import { Injectable } from '@nestjs/common';
import { BatchStatus } from '@xaday/shared';
import { PrismaService } from '../../../shared/prisma/prisma.service';
import { OutboxService } from '../../../shared/application/outbox.service';

export type CreateBatchInput = {
  neighborhoodId: string;
  supplierId?: string;
  closeAt: Date;
  minThreshold: number;
  productVariantId: string;
  targetQuantity: number;
  basePriceMinor: bigint;
  tierPricing?: unknown;
};

@Injectable()
export class CreateBatchUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly outbox: OutboxService
  ) {}

  async execute(input: CreateBatchInput) {
    const batch = await this.prisma.batch.create({
      data: {
        neighborhoodId: input.neighborhoodId,
        supplierId: input.supplierId,
        closeAt: input.closeAt,
        minThreshold: input.minThreshold,
        status: BatchStatus.OPEN,
        items: {
          create: {
            productVariantId: input.productVariantId,
            targetQuantity: input.targetQuantity,
            basePriceMinor: input.basePriceMinor,
            tierPricing: input.tierPricing as object | undefined
          }
        }
      },
      include: { items: true }
    });

    await this.outbox.publish({
      eventType: 'batch.created',
      aggregateType: 'Batch',
      aggregateId: batch.id,
      payload: { batchId: batch.id, neighborhoodId: batch.neighborhoodId },
      occurredAt: new Date()
    });

    return batch;
  }
}
