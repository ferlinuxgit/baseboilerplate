import Link from "next/link";
import { BarChart3, Building2, FileClock, Users } from "lucide-react";

const adminNav = [
  { label: "Dashboard",     href: "/admin",              icon: BarChart3 },
  { label: "Usuarios",      href: "/admin/users",        icon: Users },
  { label: "Organizaciones", href: "/admin/organizations", icon: Building2 },
  { label: "Audit logs",    href: "/admin/audit-logs",   icon: FileClock },
];

/**
 * Layout del panel de administración (Área 3).
 * TODO: añadir getCurrentAccount() + redirect si role !== "admin"
 *       cuando Área 1 entregue el middleware de Clerk.
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="border-b border-gray-800 bg-gray-900">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-red-300">Área 3 · Admin</p>
            <h1 className="text-lg font-bold">Panel de administración</h1>
          </div>
          <nav className="flex flex-wrap gap-2">
            {adminNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-800 px-3 py-2 text-sm text-gray-300 transition hover:bg-gray-800 hover:text-white"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
    </div>
  );
}
