import { z } from 'zod';

export const phoneSchema = z.string().regex(/^\+?[0-9]{9,15}$/);
export const uuidSchema = z.string().uuid();
export const amountMinorSchema = z.coerce.bigint().positive();

export const createCheckoutSchema = z.object({
  batchId: uuidSchema,
  productVariantId: uuidSchema,
  quantity: z.number().int().positive(),
  phone: phoneSchema
});

export const submitPaymentProofSchema = z.object({
  paymentId: uuidSchema,
  proofFileUrl: z.string().url(),
  customerReference: z.string().min(4).max(64),
  amountMinor: amountMinorSchema
});
