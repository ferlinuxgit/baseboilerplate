import Link from "next/link";
import { adminUsers } from "@/lib/area3/mock-data";

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Usuarios</h2>
        <p className="mt-1 text-sm text-gray-400">Listado mock; la DB real usara la tabla `users`.</p>
      </div>

      <section className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900">
        <div className="grid grid-cols-4 gap-4 border-b border-gray-800 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          <span>Usuario</span>
          <span>Email</span>
          <span>Rol</span>
          <span>Estado</span>
        </div>
        {adminUsers.map((user) => (
          <Link
            key={user.id}
            href={`/admin/users/${user.id}`}
            className="grid grid-cols-4 gap-4 border-b border-gray-800 px-5 py-4 text-sm transition last:border-b-0 hover:bg-gray-800/50"
          >
            <span className="font-medium text-white">{user.name}</span>
            <span className="truncate text-gray-400">{user.email}</span>
            <span className="capitalize text-gray-300">{user.role}</span>
            <span className="text-green-400">activo</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
