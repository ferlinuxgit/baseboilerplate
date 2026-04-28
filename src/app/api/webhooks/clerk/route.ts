import { headers } from "next/headers";
import { Webhook } from "svix";
import { eq } from "drizzle-orm";

import { getDb } from "@/lib/db/client";
import { users } from "@/lib/db/schema";

// .trim() elimina espacios/saltos de línea del .env que rompería la firma
const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET?.trim();

export async function POST(req: Request) {
  console.log("[clerk-webhook] Petición recibida");

  if (!WEBHOOK_SECRET) {
    console.log("[clerk-webhook] ERROR: CLERK_WEBHOOK_SECRET no está configurado en .env");
    return new Response("Webhook secret missing", { status: 500 });
  }

  console.log("[clerk-webhook] Secret cargado, longitud:", WEBHOOK_SECRET.length);

  // 1. Leer cabeceras svix
  const headerPayload = await headers();
  const svixId        = headerPayload.get("svix-id");
  const svixTimestamp = headerPayload.get("svix-timestamp");
  const svixSignature = headerPayload.get("svix-signature");

  console.log("[clerk-webhook] Cabeceras:", {
    "svix-id": svixId,
    "svix-timestamp": svixTimestamp,
    "svix-signature": svixSignature ? svixSignature.substring(0, 20) + "..." : null,
  });

  if (!svixId || !svixTimestamp || !svixSignature) {
    console.log("[clerk-webhook] ERROR: Faltan cabeceras svix");
    return new Response("Missing svix headers", { status: 400 });
  }

  // 2. Leer body como texto (para la verificación de firma)
  const body = await req.text();
  console.log("[clerk-webhook] Body recibido, longitud:", body.length);

  // 3. Verificar firma
  let event: { type: string; data: Record<string, unknown> };
  try {
    console.log("[clerk-webhook] Verificando firma...");
    const wh = new Webhook(WEBHOOK_SECRET);
    event = wh.verify(body, {
      "svix-id": svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    }) as typeof event;
    console.log("[clerk-webhook] Firma verificada OK. Evento:", event.type);
  } catch (err) {
    console.log("[clerk-webhook] ERROR en verificación de firma:", String(err));
    return new Response("Invalid signature", { status: 400 });
  }

  const { type, data } = event;
  const db = getDb();

  // 4. Procesar eventos
  try {
    if (type === "user.created") {
      const emails = data.email_addresses as Array<{ email_address: string }>;
      const email  = emails?.[0]?.email_address;

      if (!email) {
        console.log("[clerk-webhook] AVISO: user.created sin email (evento de prueba). Ignorando.");
        return new Response("OK", { status: 200 });
      }

      await db.insert(users).values({
        clerkId:  data.id as string,
        email,
        name:     buildName(data),
        imageUrl: (data.image_url as string) ?? null,
        role:     "user",
        active:   true,
      }).onConflictDoNothing();

      console.log("[clerk-webhook] user.created OK →", email);
    }

    if (type === "user.updated") {
      const emails = data.email_addresses as Array<{ email_address: string }>;
      const email  = emails?.[0]?.email_address;

      await db
        .update(users)
        .set({
          email:     email ?? undefined,
          name:      buildName(data),
          imageUrl:  (data.image_url as string) ?? null,
          updatedAt: new Date(),
        })
        .where(eq(users.clerkId, data.id as string));

      console.log("[clerk-webhook] user.updated OK →", data.id);
    }

    if (type === "user.deleted") {
      await db
        .update(users)
        .set({ active: false, updatedAt: new Date() })
        .where(eq(users.clerkId, data.id as string));

      console.log("[clerk-webhook] user.deleted (soft) OK →", data.id);
    }
  } catch (err) {
    console.log("[clerk-webhook] ERROR en BD:", String(err));
    return new Response("Internal error", { status: 500 });
  }

  return new Response("OK", { status: 200 });
}

function buildName(data: Record<string, unknown>): string | null {
  const parts = [data.first_name, data.last_name].filter(Boolean);
  return parts.length > 0 ? (parts as string[]).join(" ") : null;
}

