import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  currentUser,
  organizations as initialOrgs,
} from "@/lib/area3/mock-data";

// ── Tipos ──────────────────────────────────────────────────────────────────────
export interface Organization {
  id: string;
  name: string;
  slug: string;
  role: string;
  members?: OrganizationMember[];
  metrics?: { totalMembers: number; activeProjects: number; storageUsed: string };
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  avatarUrl: string;
  bio?: string;
}

export interface OrganizationMember {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
}

export interface UserPreferences {
  theme: "light" | "dark" | "system";
  language: "es" | "en";
  emailNotifications: boolean;
  productUpdates: boolean;
  securityAlerts: boolean;
}

export interface UserSession {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
}

interface AppState {
  activeOrgId: string | null;
  user: UserProfile;
  preferences: UserPreferences;
  sessions: UserSession[];
  organizations: Organization[];
  setActiveOrg: (id: string | null) => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  updatePreferences: (data: Partial<UserPreferences>) => void;
  addOrganization: (org: Organization) => void;
  revokeSession: (id: string) => void;
}

// ── Store ──────────────────────────────────────────────────────────────────────
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      activeOrgId: null,
      user: { ...currentUser },
      preferences: {
        theme: "dark",
        language: "es",
        emailNotifications: true,
        productUpdates: false,
        securityAlerts: true,
      },
      sessions: [
        { id: "session-current", device: "Windows - Chrome",  location: "Madrid, España",    lastActive: "Ahora",         current: true },
        { id: "session-mobile",  device: "iPhone - Safari",   location: "Madrid, España",    lastActive: "Hace 2 horas",  current: false },
        { id: "session-laptop",  device: "MacBook - Firefox", location: "Barcelona, España", lastActive: "Ayer",          current: false },
      ],
      organizations: [...initialOrgs],

      setActiveOrg: (id) => set({ activeOrgId: id }),

      updateProfile: (data) =>
        set((state) => ({ user: { ...state.user, ...data } })),

      updatePreferences: (data) =>
        set((state) => ({ preferences: { ...state.preferences, ...data } })),

      addOrganization: (org) =>
        set((state) => ({ organizations: [...state.organizations, org] })),

      revokeSession: (id) =>
        set((state) => ({
          sessions: state.sessions.filter((s) => s.current || s.id !== id),
        })),
    }),
    { name: "area3-dashboard-storage" }
  )
);
