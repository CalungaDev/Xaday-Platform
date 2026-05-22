export type PaymentReviewItem = {
  id: string;
  status: string;
  amountMinor: string;
  currency: string;
  customerReference?: string | null;
  proofFileUrl?: string | null;
  createdAt: string;
  updatedAt: string;
  order?: {
    id: string;
    status: string;
    totalAmountMinor: string;
    user?: {
      id: string;
      phone: string;
    };
    items?: Array<{
      id: string;
      quantity: number;
      unitPriceMinor: string;
      totalPriceMinor: string;
    }>;
  };
};

export type BatchControlItem = {
  id: string;
  status: string;
  closeAt: string;
  minThreshold: number;
  softQuantity: number;
  confirmedQuantity: number;
  neighborhood?: {
    name: string;
    city: string;
  };
  orders?: Array<{ id: string; status: string }>;
  items?: Array<{ id: string; targetQuantity: number; basePriceMinor: string }>;
};

export type AuditLogItem = {
  id: string;
  actorType: string;
  actorId?: string | null;
  action: string;
  entityType: string;
  entityId: string;
  reason?: string | null;
  createdAt: string;
};

export function formatAOA(value: string | number | bigint): string {
  return `${Number(value).toLocaleString('pt-AO')} AOA`;
}

export function progressPercent(confirmedQuantity: number, minThreshold: number): number {
  if (minThreshold <= 0) return 0;
  return Math.min(100, Math.round((confirmedQuantity / minThreshold) * 100));
}