export type CurrencyCode = 'AOA';
export type Money = {
    amountMinor: bigint;
    currency: CurrencyCode;
};
export declare function money(amountMinor: number | bigint, currency?: CurrencyCode): Money;
export declare function assertPositiveMoney(value: Money): void;
