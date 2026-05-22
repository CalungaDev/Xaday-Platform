# Business Rules

## Global

1. External APIs cannot own critical business state.
2. Every money operation requires ledger entry or documented exception.
3. Every manual operation requires audit log.
4. Payment proof is not payment confirmation.
5. Batch threshold uses confirmed paid demand.
6. WhatsApp is a channel, not source of truth.
7. QR pickup is single-use or replaced by audited exception.
8. Refund-to-wallet is optional until wallet terms are explicit.
9. Supplier confirmation is required before fulfillment.
10. Backoffice is the control plane for operational exceptions.

## Batch

- Batch can accept orders only in OPEN or THRESHOLD_REACHED state.
- Batch cannot lock before paid threshold.
- Closed or completed batch cannot reopen.
- Supplier rejection triggers supplier fallback or failure flow.

## Order

- Order is created after checkout and user ownership.
- Order counts as soft demand before payment confirmation.
- Order counts as paid demand only after payment confirmation.

## Payment

- Proof submitted enters review queue.
- Manual approval requires operator id and idempotency key.
- Rejection requires reason.
- Duplicate confirmation must be blocked.

## Ledger

- Ledger is append-only.
- Corrections use reversal or adjustment.
- Amounts are stored as minor units using BigInt.

## Pickup

- Hub must validate QR or approved exception.
- Pickup completion creates audit log.
- Delegated pickup must be recorded as exception.
