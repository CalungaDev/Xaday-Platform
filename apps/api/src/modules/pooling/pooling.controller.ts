import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { IsDateString, IsInt, IsOptional, IsString, IsUUID, Min } from 'class-validator';
import { CreateBatchUseCase } from './application/create-batch.usecase';
import { PrismaService } from '../../shared/prisma/prisma.service';

class CreateBatchDto {
  @IsUUID() neighborhoodId!: string;
  @IsOptional() @IsUUID() supplierId?: string;
  @IsDateString() closeAt!: string;
  @IsInt() @Min(1) minThreshold!: number;
  @IsUUID() productVariantId!: string;
  @IsInt() @Min(1) targetQuantity!: number;
  @IsString() basePriceMinor!: string;
}

@Controller('batches')
export class PoolingController {
  constructor(
    private readonly createBatch: CreateBatchUseCase,
    private readonly prisma: PrismaService
  ) {}

  @Get()
  async listPublicBatches() {
    return this.prisma.batch.findMany({
      where: { status: { in: ['OPEN', 'THRESHOLD_REACHED'] } },
      include: { items: { include: { productVariant: { include: { product: true } } } }, neighborhood: true },
      orderBy: { closeAt: 'asc' }
    });
  }

  @Get(':id')
  async getBatch(@Param('id') id: string) {
    return this.prisma.batch.findUniqueOrThrow({
      where: { id },
      include: { items: { include: { productVariant: { include: { product: true } } } }, neighborhood: true }
    });
  }

  @Post()
  async create(@Body() dto: CreateBatchDto) {
    return this.createBatch.execute({
      ...dto,
      closeAt: new Date(dto.closeAt),
      basePriceMinor: BigInt(dto.basePriceMinor)
    });
  }
}
