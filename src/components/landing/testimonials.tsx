import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const testimonials = [
  {
    name: "Carlos M.",
    role: "CTO en Startup SaaS",
    quote:
      "Pasamos de cero a producción en dos semanas. El sistema de módulos es brillante: añadir funcionalidades sin tocar el core es exactamente lo que necesitaba.",
    initials: "CM",
  },
  {
    name: "Laura P.",
    role: "Indie Developer",
    quote:
      "Tenía miedo de la integración con Clerk y Stripe juntos. Con este boilerplate la parte de auth y pagos estaba lista en horas. Nunca había arrancado un proyecto tan rápido.",
    initials: "LP",
  },
  {
    name: "Álvaro R.",
    role: "Lead Developer en Agencia",
    quote:
      "Lo uso como base para todos los proyectos de clientes. Ahorro entre 1 y 2 semanas por proyecto. El código es limpio, tipado y sigue convenciones modernas.",
    initials: "AR",
  },
  {
    name: "Sofía T.",
    role: "Fundadora",
    quote:
      "No soy desarrolladora senior pero el proyecto está tan bien documentado que pude personalizarlo sin problema. El docker-compose me salvó para el deploy.",
    initials: "ST",
  },
  {
    name: "Javier L.",
    role: "Full Stack Developer",
    quote:
      "Por fin un boilerplate que no te obliga a desmontar la mitad para adaptarlo. La arquitectura es sólida y las decisiones técnicas están bien explicadas.",
    initials: "JL",
  },
  {
    name: "Marina G.",
    role: "Product Engineer",
    quote:
      "La abstracción de pagos es lo que más me gustó. Cambiamos de Stripe a PayPal en un proyecto y fue cuestión de cambiar una variable de entorno.",
    initials: "MG",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-border/70 bg-secondary/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 space-y-4">
          <Badge variant="secondary">Testimonios</Badge>
          <h2 className="text-4xl font-semibold tracking-[-0.03em]">
            Lo que dicen quienes ya lo usan
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Desarrolladores e indie hackers que lanzaron sus productos más rápido.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="border-border/70 bg-card/80">
              <CardHeader className="flex-row items-center gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary text-sm font-semibold text-primary-foreground">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-7 text-muted-foreground">"{t.quote}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
