import Link from "next/link";
import { organizations } from "@/lib/area3/mock-data";

export default function AdminOrganizationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Organizaciones</h2>
        <p className="mt-1 text-sm text-gray-400">En la BBDD base este dominio se llama `workspaces`.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {organizations.map((organization) => (
          <Link
            key={organization.id}
            href={`/admin/organizations/${organization.id}`}
            className="rounded-xl border border-gray-800 bg-gray-900 p-5 transition hover:border-blue-500/50"
          >
            <h3 className="font-semibold text-white">{organization.name}</h3>
            <p className="mt-1 text-sm font-mono text-gray-500">/{organization.slug}</p>
            <p className="mt-3 text-sm text-gray-400">{organization.members.length} miembros</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
