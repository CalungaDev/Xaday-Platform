import { Body, Controller, Param, Post } from '@nestjs/common';
import { IsIn, IsOptional, IsString, IsUrl, IsUUID } from 'class-validator';
import { SubmitPaymentProofUseCase } from './application/submit-payment-proof.usecase';
import { ReviewPaymentProofUseCase } from './application/review-payment-proof.usecase';

class SubmitProofDto {
  @IsUrl() proofFileUrl!: string;
  @IsString() customerReference!: string;
  @IsString() amountMinor!: string;
  @IsOptional() @IsUUID() actorId?: string;
}

class ReviewPaymentDto {
  @IsUUID() operatorId!: string;
  @IsIn(['APPROVE', 'REJECT']) decision!: 'APPROVE' | 'REJECT';
  @IsOptional() @IsString() reason?: string;
  @IsString() idempotencyKey!: string;
}

@Controller('payments')
export class PaymentsController {
  constructor(
    private readonly submitProof: SubmitPaymentProofUseCase,
    private readonly reviewProof: ReviewPaymentProofUseCase
  ) {}

  @Post(':id/proof')
  async submit(@Param('id') paymentId: string, @Body() dto: SubmitProofDto) {
    return this.submitProof.execute({ ...dto, paymentId, amountMinor: BigInt(dto.amountMinor) });
  }

  @Post(':id/review')
  async review(@Param('id') paymentId: string, @Body() dto: ReviewPaymentDto) {
    return this.reviewProof.execute({ ...dto, paymentId });
  }
}
