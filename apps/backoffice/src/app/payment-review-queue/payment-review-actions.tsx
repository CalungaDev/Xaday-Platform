'use client';

import { useState, useTransition } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';
const DEV_OPERATOR_ID = '00000000-0000-4000-8000-000000000001';

type PaymentReviewActionsProps = {
  paymentId: string;
};

export function PaymentReviewActions({ paymentId }: PaymentReviewActionsProps) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  function review(decision: 'APPROVE' | 'REJECT') {
    setMessage(null);

    startTransition(async () => {
      const response = await fetch(`${API_URL}/payments/${paymentId}/review`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          operatorId: DEV_OPERATOR_ID,
          decision,
          reason: decision === 'REJECT' ? 'Rejeitado pelo operador no backoffice dev' : undefined,
          idempotencyKey: `payment-review:${paymentId}:${decision}:${crypto.randomUUID()}`
        })
      });

      if (!response.ok) {
        const text = await response.text();
        setMessage(`Erro: ${text}`);
        return;
      }

      setMessage(decision === 'APPROVE' ? 'Pagamento aprovado.' : 'Pagamento rejeitado.');
      window.location.reload();
    });
  }

  return (
    <div className="actions">
      <button type="button" disabled={isPending} onClick={() => review('APPROVE')}>
        Aprovar
      </button>
      <button type="button" disabled={isPending} className="danger" onClick={() => review('REJECT')}>
        Rejeitar
      </button>
      {message ? <small>{message}</small> : null}
    </div>
  );
}