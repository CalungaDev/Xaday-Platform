# Initial GitHub Issues

## Sprint 0

- chore(repo): initialize monorepo and tooling
- chore(infra): add docker compose for postgres, redis and minio
- chore(ci): add GitHub Actions verification pipeline
- docs(adr): document external API independence

## Sprint 1

- feat(catalog): create products and supplier product model
- feat(pooling): create public batch listing
- feat(pooling): create batch aggregate transitions
- test(pooling): cover threshold and locking rules

## Sprint 2

- feat(ordering): create checkout order flow
- feat(payments): create manual payment intent
- feat(payments): submit proof and review proof
- feat(backoffice): payment review queue

## Sprint 3

- feat(ledger): record manual payment journal
- feat(audit): audit all manual payment actions
- feat(idempotency): protect payment confirmation

## Sprint 4

- feat(suppliers): supplier confirmation queue
- feat(pooling): lock batch and request supplier confirmation
- feat(pooling): supplier reject and fallback event

## Sprint 5

- feat(hubs): hub assignment
- feat(verification): generate pickup QR
- feat(verification): scan pickup QR
- feat(verification): pickup exception approval
