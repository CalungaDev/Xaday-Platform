import Link from "next/link";
import { apiGet } from "../../lib/api";
import { AuditLogItem } from "../../lib/types";

export default async function AuditLogsPage() {
  const logs = await apiGet<AuditLogItem[]>("/backoffice/audit-logs").catch(
    (): AuditLogItem[] => [],
  );

  return (
    <main className="shell">
      <Link className="back-link" href="/">
        ← Voltar
      </Link>

      <header>
        <p className="eyebrow">Backoffice</p>
        <h1>Audit Logs</h1>
      </header>

      <section className="table-card">
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Actor</th>
              <th>Ação</th>
              <th>Entidade</th>
              <th>Motivo</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log: AuditLogItem) => (
              <tr key={log.id}>
                <td>{new Date(log.createdAt).toLocaleString("pt-AO")}</td>
                <td>{log.actorType}</td>
                <td>{log.action}</td>
                <td>
                  {log.entityType}
                  <br />
                  <small>{log.entityId}</small>
                </td>
                <td>{log.reason ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}