# ADR-001: Modular Monolith

## Decision

Xaday starts as a modular monolith.

## Context

The platform has complex business rules but does not yet need microservices. The priority is speed, consistency and operational control.

## Consequences

- One deployable API.
- Strong module boundaries.
- Event-driven internals through outbox.
- Future extraction possible when traffic and team justify it.
