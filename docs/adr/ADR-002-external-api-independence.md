# ADR-002: External API Independence

## Decision

No MVP-critical flow depends on WhatsApp API, payment gateways or supplier APIs.

## Reason

Local bureaucracy, contracts, KYC, provider instability and partner maturity can delay integrations.

## Consequence

The MVP must support manual payment review, manual supplier confirmation and link-based WhatsApp sharing while keeping adapters ready for automation.
