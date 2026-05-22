# API Contracts MVP

## Public

```txt
GET /api/health
GET /api/batches
GET /api/batches/:id
POST /api/orders
POST /api/payments/:id/proof
```

## Backoffice

```txt
GET /api/backoffice/payment-review-queue
POST /api/payments/:id/review
GET /api/backoffice/batch-control-tower
GET /api/backoffice/audit-logs
```

## Later

```txt
POST /api/batches/:id/lock
POST /api/batches/:id/request-supplier-confirmation
POST /api/batches/:id/confirm-supplier
POST /api/pickups/:id/scan
POST /api/pickups/:id/exceptions
POST /api/disputes
POST /api/refunds
```
