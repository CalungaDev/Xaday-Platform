"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const neighborhood = await prisma.neighborhood.upsert({
        where: { id: '00000000-0000-0000-0000-000000000001' },
        update: {},
        create: { id: '00000000-0000-0000-0000-000000000001', name: 'Kilamba', city: 'Luanda' }
    });
    const product = await prisma.product.create({
        data: {
            name: 'Fraldas',
            category: 'maternidade',
            variants: { create: { name: 'Tamanho M - pacote', unit: 'pack', sku: 'FRALDA-M-PACK' } }
        },
        include: { variants: true }
    });
    await prisma.supplier.create({
        data: {
            name: 'Fornecedor Demo',
            products: {
                create: {
                    productVariantId: product.variants[0].id,
                    basePriceMinor: BigInt(1500000),
                    availableQuantity: 100,
                    minOrderQuantity: 10,
                    serviceZones: [neighborhood.name]
                }
            }
        }
    });
    await prisma.ledgerAccount.createMany({
        data: [
            { code: 'CUSTOMER_CASH_IN', name: 'Customer Cash In' },
            { code: 'CUSTOMER_ORDER_LIABILITY', name: 'Customer Order Liability' },
            { code: 'SUPPLIER_PAYABLE', name: 'Supplier Payable' },
            { code: 'XADAY_REVENUE', name: 'Xaday Revenue' },
            { code: 'HUB_COMMISSION_PAYABLE', name: 'Hub Commission Payable' },
            { code: 'REFUND_LIABILITY', name: 'Refund Liability' }
        ],
        skipDuplicates: true
    });
}
main().finally(async () => prisma.$disconnect());
//# sourceMappingURL=seed.js.map