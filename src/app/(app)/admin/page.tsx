import { Activity, Building2, Users, WalletCards } from "lucide-react";
import { adminStats } from "@/lib/area3/mock-data";

const cards = [
  { label: "Usuarios", value: adminStats.users, icon: Users },
  { label: "Organizaciones", value: adminStats.organizations, icon: Building2 },
  { label: "Activos hoy", value: adminStats.activeToday, icon: Activity },
  { label: "MRR", value: adminStats.revenue, icon: WalletCards },
];

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Dashboard admin</h2>
        <p className="mt-1 text-sm text-gray-400">Mock listo para sustituir por /api/admin/stats y Drizzle.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <section key={card.label} className="rounded-xl border border-gray-800 bg-gray-900 p-5">
            <card.icon className="mb-4 h-5 w-5 text-blue-300" />
            <p className="text-sm text-gray-400">{card.label}</p>
            <p className="mt-1 text-2xl font-bold">{card.value}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
