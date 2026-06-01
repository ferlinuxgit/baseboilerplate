"use client";

import { organizations } from "@/lib/mockData";
import { Shield, Users, Crown, UserCheck } from "lucide-react";
import Image from "next/image";

// Aplanar todos los miembros de todas las organizaciones con su org de origen
const allMembers = organizations.flatMap((org) =>
  org.members.map((member) => ({
    ...member,
    orgName: org.name,
    orgId: org.id,
  }))
);

const roleConfig: Record<
  string,
  { label: string; color: string; icon: React.ElementType }
> = {
  owner: {
    label: "Propietario",
    color: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    icon: Crown,
  },
  admin: {
    label: "Administrador",
    color: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    icon: Shield,
  },
  member: {
    label: "Miembro",
    color: "text-gray-400 bg-gray-400/10 border-gray-400/20",
    icon: UserCheck,
  },
};

export default function MembersPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Cabecera */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Miembros</h1>
          <p className="text-gray-400 text-sm mt-1">
            Gestiona los miembros de tus organizaciones
          </p>
        </div>
        <div className="flex items-center gap-2 bg-gray-900 border border-gray-800 rounded-lg px-4 py-2">
          <Users className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-300 font-medium">
            {allMembers.length} miembros en total
          </span>
        </div>
      </div>

      {/* Lista de miembros por organización */}
      {organizations.map((org) => (
        <div
          key={org.id}
          className="rounded-xl bg-gray-900 border border-gray-800 overflow-hidden"
        >
          {/* Cabecera de la organización */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-800">
            <Image
              src={org.avatarUrl}
              alt={org.name}
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg bg-gray-700"
            />
            <div>
              <h2 className="font-semibold text-white">{org.name}</h2>
              <p className="text-xs text-gray-500">
                {org.members.length} miembro{org.members.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          {/* Tabla de miembros */}
          <div className="divide-y divide-gray-800">
            {org.members.map((member) => {
              const role = roleConfig[member.role] ?? roleConfig.member;
              const RoleIcon = role.icon;
              return (
                <div
                  key={member.id}
                  className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-800/40 transition group"
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src={member.avatarUrl}
                      alt={member.name}
                      width={36}
                      height={36}
                      className="w-9 h-9 rounded-full bg-gray-700 flex-shrink-0"
                    />
                    <div>
                      <p className="text-sm font-medium text-white">
                        {member.name}
                      </p>
                      <p className="text-xs text-gray-500">{member.email}</p>
                    </div>
                  </div>
                  <span
                    className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${role.color}`}
                  >
                    <RoleIcon className="w-3 h-3" />
                    {role.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
