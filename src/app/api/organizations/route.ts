import { organizations } from "@/lib/area3/mock-data";

/** GET /api/organizations — lista las organizaciones del usuario (mock) */
export async function GET() {
  return Response.json({ success: true, data: organizations });
}

/** POST /api/organizations — crea una nueva organización (mock) */
export async function POST(request: Request) {
  const body = await request.json();

  if (!body.name || !body.slug) {
    return Response.json(
      { success: false, error: "Nombre y slug son obligatorios" },
      { status: 400 }
    );
  }

  const newOrg = {
    id: `org-${Date.now()}`,
    name: body.name,
    slug: body.slug,
    role: "owner",
    members: [],
    metrics: { totalMembers: 1, activeProjects: 0, storageUsed: "0 GB" },
  };

  return Response.json({ success: true, data: newOrg }, { status: 201 });
}
