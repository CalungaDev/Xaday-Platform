# Module Boundaries

## Rule

A module owns its data and use cases. Other modules call public application services or react to events.

## Forbidden

- Controller accessing Prisma directly.
- Module writing another module table directly.
- Business state stored only in WhatsApp, Excel or provider dashboard.
- Payment confirmation without audit log.
- Batch threshold using unconfirmed demand.

## Allowed

- Use cases orchestrating multiple repositories inside a transaction.
- Outbox events for side effects.
- Backoffice commands for manual operations.
- Adapters for external APIs.
