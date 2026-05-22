export type BatchApi = {
  id: string;
  status: string;
  closeAt: string;
  minThreshold: number;
  softQuantity: number;
  confirmedQuantity: number;
  neighborhood?: {
    id: string;
    name: string;
    city: string;
  };
  items: Array<{
    id: string;
    targetQuantity: number;
    basePriceMinor: string;
    currency: string;
    productVariant?: {
      id: string;
      name: string;
      unit: string;
      product?: {
        id: string;
        name: string;
        category: string;
      };
    };
  }>;
};

export function formatAOA(value: string | number | bigint): string {
  return `${Number(value).toLocaleString("pt-AO")} AOA`;
}

export function getBatchTitle(batch: BatchApi): string {
  const firstItem = batch.items[0];
  const productName = firstItem?.productVariant?.product?.name ?? "Produto";
  const variantName = firstItem?.productVariant?.name ?? "";
  const neighborhood = batch.neighborhood?.name ?? "bairro";

  return `${productName} ${variantName} — ${neighborhood}`.trim();
}

export function getBatchPrice(batch: BatchApi): string {
  const firstItem = batch.items[0];
  if (!firstItem) return "Preço indisponível";

  return formatAOA(firstItem.basePriceMinor);
}

export function getProgress(batch: BatchApi): number {
  if (batch.minThreshold <= 0) return 0;
  return Math.min(
    100,
    Math.round((batch.confirmedQuantity / batch.minThreshold) * 100),
  );
}

export function getRemainingPaidDemand(batch: BatchApi): number {
  return Math.max(0, batch.minThreshold - batch.confirmedQuantity);
}
