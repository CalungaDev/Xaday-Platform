# Xaday Platform

Xaday is a batch-first, payment-safe, hub-operated platform for recurrent family supply in Angola.

This repository is a production-grade starter designed around the decisions already made in the architecture sessions:

- PWA is the primary transactional channel.
- WhatsApp is a distribution and support channel, not the source of truth.
- Payment gateways and WhatsApp APIs are optional adapters, not MVP dependencies.
- Manual payment review is first-class, auditable and automation-ready.
- Batch is the central business unit.
- Ledger is append-only and double-entry-ready.
- Backoffice is core product, not an afterthought.
- External APIs must never block core operations.

## Repository shape

```txt
apps/
  api/          NestJS API, Prisma, PostgreSQL, Redis/BullMQ-ready
  web/          Customer PWA, Next.js
  backoffice/   Operations console, Next.js
packages/
  shared/       Shared enums, DTO schemas and constants
docs/
  architecture/ Engineering blueprints
  adr/          Architecture decision records
  sprints/      Sprint plan and delivery sequence
  operations/   Manual operations and runbooks
```

## Quick start

```bash
cp .env.example .env
pnpm install
docker compose up -d
pnpm db:generate
pnpm db:migrate
pnpm dev
```

## Main commands

```bash
pnpm dev              # run api, web and backoffice
pnpm lint             # lint all workspaces
pnpm test             # run tests
pnpm build            # build all apps
pnpm db:generate      # generate Prisma client
pnpm db:migrate       # run local migration
pnpm db:studio        # open Prisma Studio
```

## MVP operating model

The MVP supports the reality of local operations:

1. Customer browses PWA without login.
2. Customer joins checkout and verifies phone.
3. System creates an order and payment intent.
4. Customer pays outside the platform and uploads proof.
5. Operator reviews proof in backoffice.
6. Confirmed payment updates order, batch paid demand and ledger.
7. Batch locks when paid threshold is reached.
8. Supplier confirmation happens before fulfillment.
9. Hub receives stock and pickup QR is generated.
10. Pickup is completed with signed token or audited exception.

## Commit strategy

Use Conventional Commits:

```txt
feat(pooling): add batch threshold transition
fix(payments): prevent duplicate manual confirmation
chore(ci): add lint workflow
docs(adr): record external api independence
```

## Branch strategy

```txt
main        stable, releasable
staging     integration branch
feature/*   one feature per task
hotfix/*    emergency fixes
```

## Definition of done

A backend feature is not done unless it has:

- use case
- validation
- state transition rule
- audit log rule
- idempotency strategy where applicable
- domain event or explicit reason for not emitting one
- tests for happy path and critical failure path
