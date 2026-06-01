import { currentUser } from "@/lib/area3/mock-data";

/** GET /api/user/me — devuelve el perfil del usuario actual (mock) */
export async function GET() {
  return Response.json({ success: true, data: currentUser });
}

/** PATCH /api/user/me — actualiza el perfil (mock) */
export async function PATCH(request: Request) {
  const body = await request.json();

  if (!body.name || body.name.trim().length < 2) {
    return Response.json(
      { success: false, error: "El nombre es obligatorio y debe tener al menos 2 caracteres" },
      { status: 400 }
    );
  }

  const updatedUser = { ...currentUser, ...body };
  return Response.json({ success: true, data: updatedUser });
}
