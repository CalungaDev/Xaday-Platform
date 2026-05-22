import { Body, Controller, Post } from '@nestjs/common';
import { IsInt, IsOptional, IsString, IsUUID, Min } from 'class-validator';
import { CreateOrderUseCase } from './application/create-order.usecase';

class CreateOrderDto {
  @IsUUID() userId!: string;
  @IsUUID() batchId!: string;
  @IsUUID() productVariantId!: string;
  @IsInt() @Min(1) quantity!: number;
  @IsString() unitPriceMinor!: string;
  @IsOptional() @IsString() idempotencyKey?: string;
}

@Controller('orders')
export class OrderingController {
  constructor(private readonly createOrder: CreateOrderUseCase) {}

  @Post()
  async create(@Body() dto: CreateOrderDto) {
    return this.createOrder.execute({ ...dto, unitPriceMinor: BigInt(dto.unitPriceMinor) });
  }
}
