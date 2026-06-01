import { auditLogs } from "@/lib/area3/mock-data";

export default function AuditLogsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Audit logs</h2>
        <p className="mt-1 text-sm text-gray-400">Pendiente de tabla `audit_logs` en la BBDD de Area 1.</p>
      </div>

      <section className="rounded-xl border border-gray-800 bg-gray-900">
        {auditLogs.map((log) => (
          <div key={log.id} className="flex flex-col gap-2 border-b border-gray-800 px-5 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-white">{log.action}</p>
              <p className="text-xs text-gray-500">{log.actor} sobre {log.target}</p>
            </div>
            <span className="text-xs text-gray-500">{log.createdAt}</span>
          </div>
        ))}
      </section>
    </div>
  );
}
