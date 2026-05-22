# ADR-003: Batch As Core Aggregate

## Decision

Batch is the central business aggregate.

## Implication

Demand, payments, logistics, supplier confirmation, pickup and settlement are coordinated around batch lifecycle.

## Guardrail

Batch threshold is based on paid confirmed demand, not clicks, carts or unreviewed payment proofs.
