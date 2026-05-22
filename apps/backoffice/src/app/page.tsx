import Link from 'next/link';
import { apiGet } from '../lib/api';
import { AuditLogItem, BatchControlItem, PaymentReviewItem } from '../lib/types';

export default async function BackofficeHome() {
  const [payments, batches, auditLogs] = await Promise.all([
    apiGet<PaymentReviewItem[]>('/backoffice/payment-review-queue').catch((): PaymentReviewItem[] => []),
    apiGet<BatchControlItem[]>('/backoffice/batch-control-tower').catch((): BatchControlItem[] => []),
    apiGet<AuditLogItem[]>('/backoffice/audit-logs').catch((): AuditLogItem[] => [])
  ]);

  const thresholdReached = batches.filter(
    (batch: BatchControlItem) => batch.status === 'THRESHOLD_REACHED'
  ).length;

  const openBatches = batches.filter(
    (batch: BatchControlItem) => batch.status === 'OPEN'
  ).length;

  return (
    <main className="shell">
      <header>
        <p className="eyebrow">Xaday Backoffice</p>
        <h1>Control tower operacional</h1>
      </header>

      <section className="stats">
        <article className="stat">
          <strong>{payments.length}</strong>
          <span>pagamentos para rever</span>
        </article>
        <article className="stat">
          <strong>{openBatches}</strong>
          <span>batches abertos</span>
        </article>
        <article className="stat">
          <strong>{thresholdReached}</strong>
          <span>com meta atingida</span>
        </article>
        <article className="stat">
          <strong>{auditLogs.length}</strong>
          <span>logs recentes</span>
        </article>
      </section>

      <section className="grid">
        <Link className="card link-card" href="/payment-review-queue">
          <h2>Payment Review Queue</h2>
          <p>Validar comprovativos e confirmar pagamentos manuais.</p>
        </Link>

        <Link className="card link-card" href="/batch-control-tower">
          <h2>Batch Control Tower</h2>
          <p>Ver batches abertos, pagos, locked e falhados.</p>
        </Link>

        <Link className="card link-card" href="/audit-logs">
          <h2>Audit Logs</h2>
          <p>Ver ações críticas de operação, dinheiro e estado.</p>
        </Link>
      </section>
    </main>
  );
}