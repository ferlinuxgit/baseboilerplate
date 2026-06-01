// ─────────────────────────────────────────────────────────────────────────────
// Área 3 — Datos ficticios centralizados
// Cuando el backend esté listo, sustituir por llamadas a la BD (Drizzle + Neon)
// ─────────────────────────────────────────────────────────────────────────────

// ── Usuario actual ────────────────────────────────────────────────────────────
export const currentUser = {
  id: "user-1",
  name: "Jamel García",
  email: "jamel@ejemplo.com",
  avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=jamel",
  bio: "Desarrollador frontend apasionado por el diseño.",
  role: "admin" as const,
  createdAt: "2025-01-15",
};

// ── Organizaciones (workspaces en la BD) ──────────────────────────────────────
export const organizations = [
  {
    id: "org-1",
    name: "Acme Corp",
    slug: "acme-corp",
    avatarUrl: "https://api.dicebear.com/7.x/identicon/svg?seed=acme",
    role: "owner" as const,
    members: [
      { id: "m-1", name: "Jamel García", email: "jamel@acme.com", role: "owner", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=jamel" },
      { id: "m-2", name: "Ana López", email: "ana@acme.com", role: "admin", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=ana" },
      { id: "m-3", name: "Carlos Ruiz", email: "carlos@acme.com", role: "member", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=carlos" },
      { id: "m-4", name: "María Torres", email: "maria@acme.com", role: "member", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria" },
    ],
    metrics: { totalMembers: 4, activeProjects: 3, storageUsed: "2.4 GB" },
  },
  {
    id: "org-2",
    name: "DevStudio",
    slug: "devstudio",
    avatarUrl: "https://api.dicebear.com/7.x/identicon/svg?seed=devstudio",
    role: "admin" as const,
    members: [
      { id: "m-5", name: "Jamel García", email: "jamel@devstudio.com", role: "admin", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=jamel" },
      { id: "m-6", name: "Pedro Sanz", email: "pedro@devstudio.com", role: "member", avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=pedro" },
    ],
    metrics: { totalMembers: 2, activeProjects: 1, storageUsed: "0.8 GB" },
  },
];

// ── Dashboard métricas ────────────────────────────────────────────────────────
export const dashboardMetrics = {
  totalUsers: 1248,
  totalOrganizations: 36,
  activeToday: 89,
  growthPercent: 12,
};

// ── Actividad reciente ────────────────────────────────────────────────────────
export const recentActivity = [
  { id: "a-1", user: "Ana López", action: "Creó una organización", time: "hace 5 min" },
  { id: "a-2", user: "Carlos Ruiz", action: "Actualizó su perfil", time: "hace 20 min" },
  { id: "a-3", user: "María Torres", action: "Invitó a un miembro", time: "hace 1 hora" },
  { id: "a-4", user: "Pedro Sanz", action: "Cambió su contraseña", time: "hace 2 horas" },
  { id: "a-5", user: "Jamel García", action: "Inició sesión", time: "hace 3 horas" },
];

// ── Admin — estadísticas ──────────────────────────────────────────────────────
export const adminStats = {
  users: 1248,
  organizations: 36,
  activeToday: 89,
  revenue: "$4,200 MRR",
};

// ── Admin — usuarios ──────────────────────────────────────────────────────────
export const adminUsers = [
  { id: "u-1", clerkId: "clerk_abc123", name: "Jamel García",  email: "jamel@ejemplo.com",  role: "admin",  active: true },
  { id: "u-2", clerkId: "clerk_def456", name: "Ana López",     email: "ana@acme.com",        role: "member", active: true },
  { id: "u-3", clerkId: "clerk_ghi789", name: "Carlos Ruiz",   email: "carlos@acme.com",     role: "member", active: false },
  { id: "u-4", clerkId: "clerk_jkl012", name: "María Torres",  email: "maria@acme.com",      role: "member", active: true },
  { id: "u-5", clerkId: "clerk_mno345", name: "Pedro Sanz",    email: "pedro@devstudio.com", role: "member", active: true },
];

export function findAdminUser(id: string) {
  return adminUsers.find((u) => u.id === id) ?? null;
}

// ── Admin — audit logs ────────────────────────────────────────────────────────
export const auditLogs = [
  { id: "log-1", action: "USER_UPDATED",        actor: "Jamel García",  target: "Ana López",    createdAt: "2025-06-01 10:32" },
  { id: "log-2", action: "ORG_CREATED",         actor: "Ana López",     target: "Acme Corp",    createdAt: "2025-05-30 09:15" },
  { id: "log-3", action: "MEMBER_INVITED",      actor: "Jamel García",  target: "Carlos Ruiz",  createdAt: "2025-05-29 17:04" },
  { id: "log-4", action: "USER_SUSPENDED",      actor: "Jamel García",  target: "Carlos Ruiz",  createdAt: "2025-05-28 11:50" },
  { id: "log-5", action: "PREFERENCES_UPDATED", actor: "María Torres",  target: "María Torres", createdAt: "2025-05-27 08:20" },
];
