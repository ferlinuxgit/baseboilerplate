"use client";

import { Menu, Bell, LogOut, User } from "lucide-react";
import { ContextSwitcher } from "@/components/area3/ContextSwitcher";
import { useState } from "react";
import Image from "next/image";
import { useAppStore } from "@/store/orgStore";
import Link from "next/link";

type HeaderProps = { onOpenMobileMenu: () => void };

export function DashboardHeader({ onOpenMobileMenu }: HeaderProps) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user } = useAppStore();

  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 px-4 py-3 bg-gray-900/80 backdrop-blur border-b border-gray-800">
      {/* Hamburger (móvil) */}
      <button
        id="mobile-menu-btn"
        className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition text-white"
        onClick={onOpenMobileMenu}
      >
        <Menu className="w-5 h-5" />
      </button>

      <ContextSwitcher />

      <div className="flex-1" />

      {/* Notificaciones */}
      <button className="relative p-2 rounded-lg hover:bg-white/10 transition text-gray-400 hover:text-white">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500" />
      </button>

      {/* Avatar / menú usuario */}
      <div className="relative">
        <button
          id="user-menu-btn"
          onClick={() => setUserMenuOpen((prev) => !prev)}
          className="flex items-center gap-2 p-1 rounded-lg hover:bg-white/10 transition"
        >
          {user.avatarUrl ? (
            <Image
              src={user.avatarUrl}
              alt={user.name}
              width={32}
              height={32}
              className="rounded-full ring-2 ring-gray-800"
            />
          ) : (
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-xs font-bold ring-2 ring-gray-800">
              {user.name[0]}
            </div>
          )}
        </button>

        {userMenuOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
            <div className="absolute right-0 mt-2 w-56 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl overflow-hidden z-50">
              <div className="p-3 border-b border-gray-800">
                <p className="text-sm font-semibold text-white">{user.name}</p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
              <Link
                href="/dashboard/settings/profile"
                onClick={() => setUserMenuOpen(false)}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-800 transition text-gray-300"
              >
                <User className="w-4 h-4" />
                Ver perfil
              </Link>
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-red-900/20 transition text-red-400">
                <LogOut className="w-4 h-4" />
                Cerrar sesión
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
