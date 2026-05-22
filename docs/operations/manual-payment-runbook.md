# Manual Payment Review Runbook

## Objective

Confirm customer payments without depending on a payment gateway.

## Operator steps

1. Open Payment Review Queue.
2. Compare expected amount, customer phone, order reference and proof.
3. Approve only if evidence is sufficient.
4. Reject with reason if amount, reference or proof is invalid.
5. Never confirm from WhatsApp alone.
6. Every decision must create audit log.

## Policy

Payment proof submitted is not payment confirmed.

Payment confirmation source can be:

- MANUAL_REVIEW
- GATEWAY_WEBHOOK
- BANK_FILE_IMPORT
- INTERNAL_WALLET
