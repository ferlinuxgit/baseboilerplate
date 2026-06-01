import { dashboardMetrics, recentActivity } from "@/lib/area3/mock-data";
import { Users, Building2, Activity, TrendingUp, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

const metrics = [
  { label: "Usuarios totales",  value: dashboardMetrics.totalUsers.toLocaleString(),       change: `+${dashboardMetrics.growthPercent}% este mes`,  icon: Users,      color: "from-blue-500 to-blue-600",     bgLight: "bg-blue-500/10" },
  { label: "Organizaciones",    value: dashboardMetrics.totalOrganizations.toLocaleString(), change: "+3 esta semana",                                  icon: Building2,  color: "from-purple-500 to-purple-600", bgLight: "bg-purple-500/10" },
  { label: "Activos hoy",       value: dashboardMetrics.activeToday.toLocaleString(),        change: "En las últimas 24 h",                             icon: Activity,   color: "from-green-500 to-green-600",   bgLight: "bg-green-500/10" },
  { label: "Crecimiento",       value: `${dashboardMetrics.growthPercent}%`,                 change: "Respecto al mes anterior",                        icon: TrendingUp, color: "from-orange-500 to-orange-600", bgLight: "bg-orange-500/10" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Resumen general de la plataforma</p>
      </div>

      {/* Accesos rápidos */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {[
          { label: "Editar perfil",       href: "/dashboard/settings/profile" },
          { label: "Crear organización",  href: "/dashboard/organizations/new" },
          { label: "Ver preferencias",    href: "/dashboard/settings/preferences" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between rounded-xl border border-gray-800 bg-gray-900 px-4 py-3 text-sm font-medium text-gray-200 transition hover:border-blue-500/50 hover:bg-gray-800"
          >
            {item.label}
            <ArrowRight className="h-4 w-4 text-gray-500" />
          </Link>
        ))}
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl bg-gray-900 border border-gray-800 p-5 hover:border-gray-700 transition group"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{metric.label}</p>
                <p className="text-3xl font-bold text-white mt-2">{metric.value}</p>
                <p className="text-xs text-gray-500 mt-1">{metric.change}</p>
              </div>
              <div className={`p-3 rounded-xl ${metric.bgLight} group-hover:scale-110 transition-transform`}>
                <metric.icon className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="mt-4 h-1 rounded-full bg-gray-800 overflow-hidden">
              <div className={`h-full rounded-full bg-gradient-to-r ${metric.color}`} style={{ width: "60%" }} />
            </div>
          </div>
        ))}
      </div>

      {/* Actividad reciente */}
      <div className="rounded-xl bg-gray-900 border border-gray-800 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-4 h-4 text-gray-400" />
          <h2 className="font-semibold text-white">Actividad reciente</h2>
        </div>
        <div className="divide-y divide-gray-800">
          {recentActivity.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between py-3 hover:bg-gray-800/30 px-2 rounded-lg transition"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xs font-bold flex-shrink-0">
                  {item.user.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <span className="text-sm font-medium text-white">{item.user}</span>
                  <span className="text-sm text-gray-400"> · {item.action}</span>
                </div>
              </div>
              <span className="text-xs text-gray-500 flex-shrink-0">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
