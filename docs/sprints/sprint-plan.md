# Sprint Plan

## Sprint 0: Foundation

Goal: repository, dev environment, CI, database and architecture guardrails.

Deliverables:
- monorepo
- Docker Compose
- Prisma schema
- CI workflow
- VS Code config
- ADRs

## Sprint 1: Batch and Catalog MVP

Goal: create and expose batches.

Deliverables:
- product variants
- supplier products
- neighborhoods
- batch creation
- public batch listing
- paid vs soft demand model

## Sprint 2: Checkout and Manual Payments

Goal: customers can create orders and submit payment proof.

Deliverables:
- guest session
- checkout session
- order creation
- payment intent
- payment proof upload metadata
- backoffice review queue

## Sprint 3: Ledger and Audit

Goal: every payment confirmation generates ledger and audit records.

Deliverables:
- ledger accounts
- ledger entries
- audit log viewer
- idempotency keys

## Sprint 4: Supplier and Fulfillment

Goal: paid batches require supplier confirmation before fulfillment.

Deliverables:
- supplier confirmation queue
- batch lock
- supplier accepted/rejected flows
- fulfillment order

## Sprint 5: Hubs and Pickup

Goal: hub receives products and validates pickup.

Deliverables:
- hub assignment
- pickup QR token
- pickup completion
- exception pickup flow

## Sprint 6: Disputes, Refunds and Rollover

Goal: handle batch failures and customer issues.

Deliverables:
- dispute desk
- refund cases
- rollover option
- settlement freeze rule

## Sprint 7: Optional Integrations

Goal: add adapters without changing core.

Deliverables:
- WhatsApp Cloud API adapter
- payment gateway adapter
- SMS adapter
- supplier adapter skeleton
