# System Context

```txt
Customer PWA
  -> API
  -> PostgreSQL
  -> Outbox Events
  -> Workers
       -> optional WhatsApp adapter
       -> optional SMS adapter
       -> optional payment gateway adapter
       -> optional supplier adapter

Backoffice
  -> API
  -> operational queues
```

## Source of truth

The source of truth is the backend database, ledger, audit logs and domain events.

WhatsApp, SMS, gateways, supplier APIs and spreadsheets are channels or adapters. They cannot own business state.
