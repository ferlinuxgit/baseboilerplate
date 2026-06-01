import { adminUsers } from "@/lib/area3/mock-data";

/** GET /api/admin/users — lista de usuarios (mock; sustituir por Drizzle) */
export async function GET() {
  return Response.json({ success: true, data: adminUsers });
}
