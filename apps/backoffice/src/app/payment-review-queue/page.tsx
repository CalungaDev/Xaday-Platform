import Link from 'next/link';
import { apiGet } from '../../lib/api';
import { formatAOA, PaymentReviewItem } from '../../lib/types';
import { PaymentReviewActions } from './payment-review-actions';

export default async function PaymentReviewQueuePage() {
  const payments = await apiGet<PaymentReviewItem[]>('/backoffice/payment-review-queue').catch(
    (): PaymentReviewItem[] => []
  );

  return (
    <main className="shell">
      <Link className="back-link" href="/">
        ← Voltar
      </Link>

      <header>
        <p className="eyebrow">Backoffice</p>
        <h1>Payment Review Queue</h1>
      </header>

      {payments.length === 0 ? (
        <section className="card">
          <h2>Sem comprovativos pendentes.</h2>
          <p>Quando clientes submeterem comprovativos, eles aparecerão aqui.</p>
        </section>
      ) : (
        <section className="table-card">
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Referência</th>
                <th>Valor</th>
                <th>Status</th>
                <th>Comprovativo</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment: PaymentReviewItem) => (
                <tr key={payment.id}>
                  <td>{payment.order?.user?.phone ?? '—'}</td>
                  <td>{payment.customerReference ?? '—'}</td>
                  <td>{formatAOA(payment.amountMinor)}</td>
                  <td>
                    <span className="pill">{payment.status}</span>
                  </td>
                  <td>
                    {payment.proofFileUrl ? (
                      <a href={payment.proofFileUrl} target="_blank" rel="noreferrer">
                        abrir
                      </a>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td>
                    <PaymentReviewActions paymentId={payment.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </main>
  );
}