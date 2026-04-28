import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:py-32">
      <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        {/* Text */}
        <div className="space-y-8">
          <Badge className="border-accent/30 bg-accent/10 text-accent-foreground">
            Next.js · PostgreSQL · Clerk · Stripe · PayPal
          </Badge>
          <div className="space-y-6">
            <h1 className="max-w-2xl text-5xl font-semibold tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
              La base que necesitabas para lanzar tu producto.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-muted-foreground">
              Marketing, e-commerce y SaaS sobre un único núcleo estable. Auth, pagos y base de datos
              listos para producción. Tú solo construyes lo que te diferencia.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href="/sign-up">Empezar gratis</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="#features">Ver características</Link>
            </Button>
          </div>
          <div className="flex flex-wrap gap-6 border-t border-border/70 pt-8 text-sm text-muted-foreground">
            <span>✓ Sin tarjeta de crédito</span>
            <span>✓ Listo en minutos</span>
            <span>✓ Código abierto</span>
          </div>
        </div>

        {/* Visual stack card */}
        <div className="grid-surface space-y-3 rounded-[2rem] border border-border/70 p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Stack incluido</p>
          {[
            ["Frontend", "Next.js App Router + Tailwind + shadcn/ui"],
            ["Auth", "Clerk · SSO · OAuth · roles y permisos"],
            ["Base de datos", "PostgreSQL + Drizzle ORM"],
            ["Pagos", "Stripe + PayPal desde una sola API"],
            ["Deploy", "Docker + Coolify · listo para producción"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-border/50 bg-background/80 px-4 py-3">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="mt-1 text-sm font-medium">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
