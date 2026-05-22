import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../../shared/prisma/prisma.service';

@Controller('backoffice')
export class BackofficeController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('payment-review-queue')
  async paymentReviewQueue() {
    return this.prisma.payment.findMany({
      where: { status: { in: ['PROOF_SUBMITTED', 'UNDER_REVIEW'] } },
      include: { order: { include: { user: true, items: true } } },
      orderBy: { updatedAt: 'asc' }
    });
  }

  @Get('batch-control-tower')
  async batchControlTower() {
    return this.prisma.batch.findMany({
      include: { neighborhood: true, items: true, orders: true },
      orderBy: { closeAt: 'asc' }
    });
  }

  @Get('audit-logs')
  async auditLogs() {
    return this.prisma.auditLog.findMany({ orderBy: { createdAt: 'desc' }, take: 100 });
  }
}
