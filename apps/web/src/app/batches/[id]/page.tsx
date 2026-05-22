import Link from 'next/link';
import { apiGet } from '../../../lib/api';
import {
  BatchApi,
  getBatchPrice,
  getBatchTitle,
  getProgress,
  getRemainingPaidDemand
} from '../../../lib/types';

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function BatchDetailPage({ params }: PageProps) {
  const { id } = await params;
  const batch = await apiGet<BatchApi>(`/batches/${id}`);

  const progress = getProgress(batch);
  const remaining = getRemainingPaidDemand(batch);

  return (
    <main className="shell">
      <Link className="back-link" href="/">
        ← Voltar
      </Link>

      <section className="hero compact">
        <p className="eyebrow">{batch.status}</p>
        <h1>{getBatchTitle(batch)}</h1>
        <p>
          Batch em {batch.neighborhood?.name ?? 'bairro não definido'}, {batch.neighborhood?.city ?? 'Angola'}.
        </p>
      </section>

      <section className="detail-card">
        <div>
          <p className="eyebrow">Preço atual</p>
          <p className="price">{getBatchPrice(batch)}</p>
        </div>

        <div className="bar">
          <span style={{ width: `${progress}%` }} />
        </div>

        <p>
          {remaining === 0
            ? 'Meta paga atingida. O próximo passo é confirmação operacional.'
            : `Faltam ${remaining} pagamentos confirmados para fechar.`}
        </p>

        <div className="metrics">
          <div>
            <strong>{batch.softQuantity}</strong>
            <span>interessados</span>
          </div>
          <div>
            <strong>{batch.confirmedQuantity}</strong>
            <span>pagos</span>
          </div>
          <div>
            <strong>{batch.minThreshold}</strong>
            <span>meta</span>
          </div>
        </div>

        <button type="button">Entrar no batch</button>

        <p className="muted">
          Checkout real, OTP e pagamento manual entram no próximo patch. Este botão ainda não cria order.
        </p>
      </section>
    </main>
  );
}