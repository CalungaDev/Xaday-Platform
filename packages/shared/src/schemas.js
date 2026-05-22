"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.submitPaymentProofSchema = exports.createCheckoutSchema = exports.amountMinorSchema = exports.uuidSchema = exports.phoneSchema = void 0;
const zod_1 = require("zod");
exports.phoneSchema = zod_1.z.string().regex(/^\+?[0-9]{9,15}$/);
exports.uuidSchema = zod_1.z.string().uuid();
exports.amountMinorSchema = zod_1.z.coerce.bigint().positive();
exports.createCheckoutSchema = zod_1.z.object({
    batchId: exports.uuidSchema,
    productVariantId: exports.uuidSchema,
    quantity: zod_1.z.number().int().positive(),
    phone: exports.phoneSchema
});
exports.submitPaymentProofSchema = zod_1.z.object({
    paymentId: exports.uuidSchema,
    proofFileUrl: zod_1.z.string().url(),
    customerReference: zod_1.z.string().min(4).max(64),
    amountMinor: exports.amountMinorSchema
});
//# sourceMappingURL=schemas.js.map