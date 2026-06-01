"use client";

import { useState } from "react";
import { useAppStore } from "@/store/orgStore";
import { ChevronDown, Check, Building2, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function ContextSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const { organizations, activeOrgId, setActiveOrg, user } = useAppStore();
  const activeOrg = organizations.find((o) => o.id === activeOrgId);

  return (
    <div className="relative">
      <button
        id="btn-context-switcher"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/10 transition text-sm font-medium text-white border border-gray-800 bg-gray-900/50"
      >
        {activeOrg ? (
          <Building2 className="w-4 h-4 text-purple-400" />
        ) : (
          <User className="w-4 h-4 text-blue-400" />
        )}
        <span className="max-w-[120px] truncate">
          {activeOrg ? activeOrg.name : "Personal"}
        </span>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-gray-500 transition-transform",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setIsOpen(false)} />
          <div className="absolute left-0 mt-2 w-64 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl overflow-hidden z-40">
            <div className="p-2 border-b border-gray-800">
              <p className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Cambiar contexto
              </p>
            </div>

            <div className="p-1.5 space-y-1">
              {/* Personal */}
              <button
                onClick={() => { setActiveOrg(null); setIsOpen(false); }}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition",
                  !activeOrgId
                    ? "bg-blue-600/10 text-blue-400"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600/20 text-blue-400">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium">Personal</p>
                    <p className="text-[10px] opacity-70">{user.email}</p>
                  </div>
                </div>
                {!activeOrgId && <Check className="w-4 h-4" />}
              </button>

              <div className="h-px bg-gray-800 my-1" />

              {/* Organizaciones */}
              {organizations.map((org) => (
                <button
                  key={org.id}
                  onClick={() => { setActiveOrg(org.id); setIsOpen(false); }}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition",
                    activeOrgId === org.id
                      ? "bg-purple-600/10 text-purple-400"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-purple-600/20 text-purple-400">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium">{org.name}</p>
                      <p className="text-[10px] opacity-70">/{org.slug}</p>
                    </div>
                  </div>
                  {activeOrgId === org.id && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
