import { BatchCard } from '../components/batch-card';
import { apiGet } from '../lib/api';
import { BatchApi } from '../lib/types';

export default async function HomePage() {
  const batches = await apiGet<BatchApi[]>('/batches').catch(() => []);

  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Xaday</p>
        <h1>Compras coletivas por bairro, com pagamento auditável e pickup comunitário.</h1>
        <p>
          Entre num batch, acompanhe a meta paga e desbloqueie melhor preço quando a procura real for confirmada.
        </p>
      </section>

      {batches.length === 0 ? (
        <section className="empty">
          <h2>Nenhum batch aberto neste momento.</h2>
          <p>Assim que a operação abrir novos batches por bairro, eles aparecem aqui.</p>
        </section>
      ) : (
        <section className="grid">
          {batches.map(batch => (
            <BatchCard key={batch.id} batch={batch} />
          ))}
        </section>
      )}
    </main>
  );
}