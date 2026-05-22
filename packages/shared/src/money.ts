export type CurrencyCode = 'AOA';

export type Money = {
  amountMinor: bigint;
  currency: CurrencyCode;
};

export function money(amountMinor: number | bigint, currency: CurrencyCode = 'AOA'): Money {
  return { amountMinor: BigInt(amountMinor), currency };
}

export function assertPositiveMoney(value: Money): void {
  if (value.amountMinor <= 0n) {
    throw new Error('Money amount must be positive');
  }
}
