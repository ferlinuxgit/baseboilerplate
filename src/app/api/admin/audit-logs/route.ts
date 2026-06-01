import { auditLogs } from "@/lib/area3/mock-data";

/** GET /api/admin/audit-logs — audit log entries (mock; sustituir por Drizzle) */
export async function GET() {
  return Response.json({ success: true, data: auditLogs });
}
