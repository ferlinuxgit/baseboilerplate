"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";

const faqs = [
  {
    question: "¿Puedo usar este boilerplate para proyectos comerciales?",
    answer:
      "Sí, completamente. El boilerplate está pensado precisamente para construir productos reales. Puedes usarlo para proyectos propios, de clientes o como base de un SaaS comercial.",
  },
  {
    question: "¿Qué necesito para arrancar el proyecto en local?",
    answer:
      "Node.js, Docker y una cuenta en Clerk (gratuita). Copia el .env.example, configura tus claves de Clerk, levanta PostgreSQL con docker compose up -d y ejecuta npm run dev. En unos minutos tienes todo corriendo.",
  },
  {
    question: "¿Funciona con Stripe y PayPal al mismo tiempo?",
    answer:
      "Sí. La abstracción de pagos unifica ambos proveedores bajo una misma API interna. El proveedor se elige por parámetro o variable de entorno. Puedes tener ambos activos y el usuario elige cuál usar en el checkout.",
  },
  {
    question: "¿Cómo añado una nueva sección o módulo?",
    answer:
      "Crea un archivo src/extensions/mi-modulo/module.ts que exporte un moduleDefinition cumpliendo el contrato AppModule. Luego ejecuta npm run modules:sync. El módulo aparece automáticamente en navegación, home y dashboard sin tocar el core.",
  },
  {
    question: "¿Incluye migraciones de base de datos?",
    answer:
      "Los esquemas están definidos con Drizzle ORM. Por ahora se usa drizzle-kit push para sincronizar el esquema con la base de datos en desarrollo. Las migraciones automáticas forman parte del roadmap.",
  },
  {
    question: "¿Hay soporte para multi-tenant o workspaces?",
    answer:
      "Sí. El esquema de base de datos incluye las tablas workspaces y workspace_members desde el principio. El módulo SaaS define el modelo multi-tenant. La lógica de permisos por workspace forma parte del roadmap de RBAC.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 space-y-4">
          <Badge>FAQ</Badge>
          <h2 className="text-4xl font-semibold tracking-[-0.03em]">Preguntas frecuentes</h2>
          <p className="max-w-2xl text-muted-foreground">
            Todo lo que necesitas saber antes de empezar.
          </p>
        </div>

        <div className="max-w-3xl space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-2xl border border-border/70 bg-card/80">
              <button
                id={`faq-item-${i}`}
                className="flex w-full items-center justify-between px-6 py-5 text-left transition hover:bg-secondary/40"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-medium">{faq.question}</span>
                <span className="ml-4 shrink-0 text-xl text-muted-foreground leading-none">
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <div className="border-t border-border/70 px-6 py-5">
                  <p className="text-sm leading-7 text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
