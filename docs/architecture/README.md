# Xaday Architecture

## North star

Xaday is batch-first, payment-safe and hub-operated.

## Primary constraints

- Angola reality first: manual payments, limited integrations, human hubs and supplier friction.
- No external API is required for the MVP to work.
- Every critical action is auditable.
- Every money movement is ledger-backed.
- Every external integration is behind an adapter.

## Core modules

- Pooling: batch lifecycle and paid demand thresholds.
- Ordering: checkout, order state and customer ownership.
- Payments: payment intents, proofs, manual review and future gateways.
- Ledger: append-only entries and journal-ready records.
- Suppliers: confirmation before fulfillment.
- Hubs: receiving, capacity and host operations.
- Verification: QR pickup and exception handling.
- Disputes: refund, rollover and settlement freeze logic.
- Backoffice: operational control tower.
