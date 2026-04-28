import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: "⚡",
    title: "Módulos auto-registrados",
    description:
      "Añade nuevas verticales sin tocar el core. Solo crea un module.ts y ejecuta modules:sync.",
  },
  {
    icon: "🔐",
    title: "Auth completa con Clerk",
    description:
      "Registro, login, OAuth, roles de admin y sincronización automática con tu base de datos.",
  },
  {
    icon: "💳",
    title: "Pagos unificados",
    description:
      "Una sola API para Stripe y PayPal. Checkout sessions, redirects internos y extensible a otros gateways.",
  },
  {
    icon: "🗄️",
    title: "PostgreSQL + Drizzle",
    description:
      "Esquemas tipados para usuarios, workspaces, productos, precios y órdenes. Listo para crecer.",
  },
  {
    icon: "🚀",
    title: "Deploy en un comando",
    description:
      "Dockerfile + docker-compose incluidos. Compatible con Coolify, Railway y cualquier VPS.",
  },
  {
    icon: "🎨",
    title: "UI extensible",
    description:
      "Tailwind CSS + shadcn/ui. Sistema de diseño consistente y fácil de adaptar a tu marca.",
  },
];

export function Features() {
  return (
    <section id="features" className="border-t border-border/70 bg-secondary/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 space-y-4">
          <Badge variant="secondary">Características</Badge>
          <h2 className="text-4xl font-semibold tracking-[-0.03em]">
            Todo lo que necesitas, nada de lo que no.
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Un núcleo pequeño y estable con las capacidades transversales que todo producto necesita.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="border-border/70 bg-card/80">
              <CardHeader>
                <div className="mb-2 text-3xl">{f.icon}</div>
                <CardTitle className="text-lg">{f.title}</CardTitle>
                <CardDescription>{f.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
