import { Injectable } from "@nestjs/common";
import { OrderStatus, PaymentStatus } from "@xaday/shared";
import { randomBytes } from "crypto";
import { PrismaService } from "../../../shared/prisma/prisma.service";
import { OutboxService } from "../../../shared/application/outbox.service";
import { AuditService } from "../../../shared/application/audit.service";

export type CreateOrderInput = {
  userId: string;
  batchId: string;
  productVariantId: string;
  quantity: number;
  unitPriceMinor: bigint;
  idempotencyKey?: string;
};

@Injectable()
export class CreateOrderUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly outbox: OutboxService,
    private readonly audit: AuditService,
  ) {}

  async execute(input: CreateOrderInput) {
    const totalAmountMinor = input.unitPriceMinor * BigInt(input.quantity);
    const customerReference = `XDY-${randomBytes(4).toString('hex').toUpperCase()}`;

    const order = await this.prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          userId: input.userId,
          batchId: input.batchId,
          status: OrderStatus.AWAITING_PAYMENT,
          totalAmountMinor,
          idempotencyKey: input.idempotencyKey,
          items: {
            create: {
              productVariantId: input.productVariantId,
              quantity: input.quantity,
              unitPriceMinor: input.unitPriceMinor,
              totalPriceMinor: totalAmountMinor,
            },
          },
          payments: {
            create: {
              status: PaymentStatus.AWAITING_CUSTOMER_PAYMENT,
              amountMinor: totalAmountMinor,
              customerReference,
              expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 6),
            },
          },
        },
        include: { payments: true, items: true },
      });

      await tx.batch.update({
        where: { id: input.batchId },
        data: { softQuantity: { increment: input.quantity } },
      });

      return created;
    });

    await this.audit.record({
      actorType: "USER",
      actorId: input.userId,
      action: "order.created",
      entityType: "Order",
      entityId: order.id,
      nextState: { status: order.status },
    });

    await this.outbox.publish({
      eventType: "order.created",
      aggregateType: "Order",
      aggregateId: order.id,
      payload: {
        orderId: order.id,
        batchId: order.batchId,
        amountMinor: String(order.totalAmountMinor),
      },
      occurredAt: new Date(),
    });

    return order;
  }
}
