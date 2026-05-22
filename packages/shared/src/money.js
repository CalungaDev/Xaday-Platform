"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.money = money;
exports.assertPositiveMoney = assertPositiveMoney;
function money(amountMinor, currency = 'AOA') {
    return { amountMinor: BigInt(amountMinor), currency };
}
function assertPositiveMoney(value) {
    if (value.amountMinor <= 0n) {
        throw new Error('Money amount must be positive');
    }
}
//# sourceMappingURL=money.js.map