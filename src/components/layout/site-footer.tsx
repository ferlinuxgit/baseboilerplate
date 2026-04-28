import Link from "next/link";

import { siteConfig } from "@/lib/config/site";

const footerLinks = {
  Producto: [
    { label: "Características", href: "/#features" },
    { label: "Precios", href: "/#pricing" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "FAQ", href: "/#faq" },
  ],
  Legal: [
    { label: "Términos de servicio", href: "/terms" },
    { label: "Política de privacidad", href: "/privacy" },
    { label: "Política de cookies", href: "/cookies" },
  ],
  Empresa: [
    { label: "Sobre nosotros", href: "/about" },
    { label: "Contacto", href: "/contact" },
    { label: "Testimonios", href: "/#testimonials" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-background/80">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex size-8 items-center justify-center rounded-xl bg-primary text-xs font-bold text-primary-foreground">
                UB
              </div>
              <p className="font-semibold">{siteConfig.name}</p>
            </div>
            <p className="max-w-xs text-sm leading-6 text-muted-foreground">
              Boilerplate universal para lanzar productos web sin rehacer la arquitectura cada vez.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section} className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                {section}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border/70 pt-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link href="/terms" className="transition hover:text-foreground">Términos</Link>
            <Link href="/privacy" className="transition hover:text-foreground">Privacidad</Link>
            <Link href="/cookies" className="transition hover:text-foreground">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
