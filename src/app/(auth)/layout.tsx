import Link from "next/link";
import type { ReactNode } from "react";

import { SiteHeader } from "@/components/layout/site-header";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
        {/* Decorative grid background matching Persona A's design */}
        <div className="pointer-events-none absolute inset-0 -z-10 grid-surface opacity-40" />
        {children}
      </main>
      {/* Minimal footer for legal links — consistent with Persona A's footer */}
      <footer className="border-t border-border/70 py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-6 text-sm text-muted-foreground">
          <Link href="/terms" className="transition hover:text-foreground">
            Términos de servicio
          </Link>
          <Link href="/privacy" className="transition hover:text-foreground">
            Política de privacidad
          </Link>
          <Link href="/cookies" className="transition hover:text-foreground">
            Cookies
          </Link>
        </div>
      </footer>
    </div>
  );
}
