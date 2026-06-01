import { adminStats } from "@/lib/area3/mock-data";

/** GET /api/admin/stats — métricas globales (mock; sustituir por Drizzle) */
export async function GET() {
  return Response.json({ success: true, data: adminStats });
}
