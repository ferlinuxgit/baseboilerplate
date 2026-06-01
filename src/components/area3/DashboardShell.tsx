"use client";

import { useState } from "react";
import { Sidebar } from "@/components/area3/Sidebar";
import { DashboardHeader } from "@/components/area3/DashboardHeader";

/**
 * Wrapper cliente para el dashboard.
 * Gestiona el estado del menú móvil y permite que el layout padre sea un Server Component.
 */
export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <DashboardHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
