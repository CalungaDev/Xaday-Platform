import { z } from 'zod';
export declare const phoneSchema: z.ZodString;
export declare const uuidSchema: z.ZodString;
export declare const amountMinorSchema: z.ZodBigInt;
export declare const createCheckoutSchema: z.ZodObject<{
    batchId: z.ZodString;
    productVariantId: z.ZodString;
    quantity: z.ZodNumber;
    phone: z.ZodString;
}, "strip", z.ZodTypeAny, {
    batchId: string;
    productVariantId: string;
    quantity: number;
    phone: string;
}, {
    batchId: string;
    productVariantId: string;
    quantity: number;
    phone: string;
}>;
export declare const submitPaymentProofSchema: z.ZodObject<{
    paymentId: z.ZodString;
    proofFileUrl: z.ZodString;
    customerReference: z.ZodString;
    amountMinor: z.ZodBigInt;
}, "strip", z.ZodTypeAny, {
    paymentId: string;
    proofFileUrl: string;
    customerReference: string;
    amountMinor: bigint;
}, {
    paymentId: string;
    proofFileUrl: string;
    customerReference: string;
    amountMinor: bigint;
}>;
