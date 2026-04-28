import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "Starter",
    price: "Gratis",
    period: null,
    description: "Para proyectos personales y prototipos.",
    features: [
      "1 workspace",
      "Auth con Clerk",
      "Deploy con Docker",
      "3 módulos base",
      "Soporte comunidad",
    ],
    cta: "Empezar gratis",
    href: "/sign-up",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "49€",
    period: "/mes",
    description: "Para equipos que construyen productos reales.",
    features: [
      "Workspaces ilimitados",
      "Stripe + PayPal integrados",
      "Panel de administración",
      "Roles y permisos avanzados",
      "Soporte prioritario",
      "Actualizaciones del core",
    ],
    cta: "Empezar con Pro",
    href: "/sign-up",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: null,
    description: "Para organizaciones con necesidades avanzadas.",
    features: [
      "Todo lo de Pro",
      "SLA garantizado",
      "Onboarding dedicado",
      "Módulos a medida",
      "Facturación personalizada",
    ],
    cta: "Contactar",
    href: "/contact",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 space-y-4">
          <Badge>Precios</Badge>
          <h2 className="text-4xl font-semibold tracking-[-0.03em]">Planes para cada etapa</h2>
          <p className="max-w-2xl text-muted-foreground">
            Empieza gratis y escala cuando lo necesites. Sin sorpresas.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={
                plan.highlighted
                  ? "border-primary bg-primary text-primary-foreground shadow-panel"
                  : "border-border/70 bg-card/80"
              }
            >
              <CardHeader>
                <CardDescription
                  className={plan.highlighted ? "text-primary-foreground/70" : undefined}
                >
                  {plan.name}
                </CardDescription>
                <CardTitle className="text-4xl font-semibold tracking-[-0.03em]">
                  {plan.price}
                  {plan.period && (
                    <span className="text-lg font-normal opacity-70">{plan.period}</span>
                  )}
                </CardTitle>
                <p
                  className={`text-sm ${
                    plan.highlighted ? "text-primary-foreground/80" : "text-muted-foreground"
                  }`}
                >
                  {plan.description}
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className={`flex items-center gap-2 text-sm ${
                        plan.highlighted ? "text-primary-foreground/90" : "text-muted-foreground"
                      }`}
                    >
                      <span
                        className={
                          plan.highlighted ? "text-primary-foreground" : "text-primary"
                        }
                      >
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className="w-full"
                  variant={plan.highlighted ? "secondary" : "default"}
                >
                  <Link href={plan.href}>{plan.cta}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
