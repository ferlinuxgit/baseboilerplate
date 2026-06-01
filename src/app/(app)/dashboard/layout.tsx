import { DashboardShell } from "@/components/area3/DashboardShell";

/**
 * Layout del dashboard de usuario (Área 3).
 * Server Component: delega el estado del menú móvil a DashboardShell (client).
 * TODO: añadir getCurrentAccount() + redirect cuando Área 1 entregue el auth.
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
