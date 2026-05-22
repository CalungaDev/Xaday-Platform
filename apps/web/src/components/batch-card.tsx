import Link from "next/link";
import {
  BatchApi,
  getBatchPrice,
  getBatchTitle,
  getProgress,
  getRemainingPaidDemand,
} from "../lib/types";

type BatchCardProps = {
  batch: BatchApi;
};

export function BatchCard({ batch }: BatchCardProps) {
  const progress = getProgress(batch);
  const remaining = getRemainingPaidDemand(batch);
  const closeAt = new Date(batch.closeAt);

  return (
    <article className="card">
      <div>
        <p className="eyebrow">
          {batch.neighborhood?.city ?? "Angola"} · fecha{" "}
          {closeAt.toLocaleString("pt-AO")}
        </p>
        <h2>{getBatchTitle(batch)}</h2>
        <p className="price">{getBatchPrice(batch)}</p>
      </div>

      <div className="bar">
        <span style={{ width: `${progress}%` }} />
      </div>

      <p>
        {remaining === 0
          ? "Meta paga atingida"
          : `Faltam ${remaining} pagamentos confirmados para fechar o batch`}
      </p>

      <p className="muted">
        Interesse: {batch.softQuantity} · Pagos: {batch.confirmedQuantity} ·
        Meta: {batch.minThreshold}
      </p>

      <Link className="button" href={`/batches/${batch.id}`}>
        Ver batch
      </Link>
    </article>
  );
}
