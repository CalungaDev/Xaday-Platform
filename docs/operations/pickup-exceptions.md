# Pickup Exceptions

## Normal flow

QR generated -> hub scans -> token validated -> pickup completed -> audit log created.

## Exception flow

If QR fails or customer delegates pickup:

1. Hub opens exception request.
2. Operator reviews customer identity and order status.
3. Operator approves or rejects.
4. System creates pickup exception log.
5. Pickup can be completed only after approval.

## Forbidden

No product leaves the hub without either QR validation or approved exception.
