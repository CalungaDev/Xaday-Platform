import Link from "next/link";
import { apiGet } from "../../lib/api";
import { BatchControlItem, progressPercent } from "../../lib/types";

export default async function BatchControlTowerPage() {
  const batches = await apiGet<BatchControlItem[]>(
    "/backoffice/batch-control-tower",
  ).catch((): BatchControlItem[] => []);

  return (
    <main className="shell">
      <Link className="back-link" href="/">
        ← Voltar
      </Link>

      <header>
        <p className="eyebrow">Backoffice</p>
        <h1>Batch Control Tower</h1>
      </header>

      <section className="table-card">
        <table>
          <thead>
            <tr>
              <th>Bairro</th>
              <th>Status</th>
              <th>Soft demand</th>
              <th>Pagos</th>
              <th>Meta</th>
              <th>Progresso</th>
              <th>Fecho</th>
            </tr>
          </thead>
          <tbody>
            {batches.map((batch: BatchControlItem) => {
              const progress = progressPercent(
                batch.confirmedQuantity,
                batch.minThreshold,
              );

              return (
                <tr key={batch.id}>
                  <td>
                    {batch.neighborhood?.name ?? "—"}
                    <br />
                    <small>{batch.neighborhood?.city ?? "—"}</small>
                  </td>
                  <td>
                    <span className="pill">{batch.status}</span>
                  </td>
                  <td>{batch.softQuantity}</td>
                  <td>{batch.confirmedQuantity}</td>
                  <td>{batch.minThreshold}</td>
                  <td>
                    <div className="bar">
                      <span style={{ width: `${progress}%` }} />
                    </div>
                    <small>{progress}%</small>
                  </td>
                  <td>{new Date(batch.closeAt).toLocaleString("pt-AO")}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </main>
  );
}