"use client";

import { useAppStore } from "@/store/orgStore";
import { Building2, Users, Plus } from "lucide-react";
import Link from "next/link";

export default function OrganizationsPage() {
  const { organizations } = useAppStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Organizaciones</h1>
          <p className="text-gray-400 text-sm mt-1">
            Tienes acceso a {organizations.length} organización{organizations.length !== 1 ? "es" : ""}
          </p>
        </div>
        <Link
          href="/dashboard/organizations/new"
          id="btn-new-org"
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition shadow-lg shadow-blue-900/20"
        >
          <Plus className="w-4 h-4" />
          Nueva org
        </Link>
      </div>

      {organizations.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center rounded-xl bg-gray-900 border border-gray-800 border-dashed">
          <Building2 className="w-10 h-10 text-gray-600 mb-3" />
          <p className="text-gray-400 font-medium">Aún no tienes organizaciones</p>
          <Link href="/dashboard/organizations/new" className="mt-3 text-sm text-blue-400 hover:text-blue-300 transition">
            Crear tu primera organización →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {organizations.map((org) => (
            <Link
              key={org.id}
              href={`/dashboard/organizations/${org.id}`}
              className="group block rounded-xl bg-gray-900 border border-gray-800 p-5 hover:border-purple-500/50 hover:bg-gray-800/50 transition"
            >
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-purple-500/20 group-hover:bg-purple-500/30 transition flex-shrink-0">
                  <Building2 className="w-5 h-5 text-purple-400" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-white truncate">{org.name}</h3>
                  <p className="text-xs text-gray-500 font-mono">/{org.slug}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Users className="w-3.5 h-3.5" />
                      {org.members?.length ?? 0} miembros
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${org.role === "owner" ? "bg-yellow-500/20 text-yellow-400" : "bg-blue-500/20 text-blue-400"}`}>
                      {org.role}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
