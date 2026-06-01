# Área 3 — Dashboard de usuario, Organizaciones y Panel de Admin

> **Rama**: `feature/area3-dashboard-admin`  
> **Responsable**: Pareja 2 (2 desarrolladores)  
> **Estado**: ✅ UI y APIs mock implementadas · ⏳ Integración con BD real pendiente (Área 1)

---

## ¿Qué hace esta área?

Todo lo que ve el usuario **después de iniciar sesión**:

| Bloque | Rutas | Estado |
|--------|-------|--------|
| **A · Dashboard usuario** | `/dashboard`, `/dashboard/settings/*` | ✅ Mock |
| **B · Organizaciones** | `/dashboard/organizations/*` | ✅ Mock |
| **C · Panel de Admin** | `/admin`, `/admin/users/*`, `/admin/organizations/*`, `/admin/audit-logs` | ✅ Mock |
| **APIs** | `/api/user/me`, `/api/organizations`, `/api/admin/*` | ✅ Mock |

---

## Estructura de archivos añadidos

```
src/
├── app/
│   ├── (app)/
│   │   ├── dashboard/
│   │   │   ├── layout.tsx              ← Layout con sidebar + header
│   │   │   ├── page.tsx                ← Dashboard principal (métricas)
│   │   │   ├── organizations/
│   │   │   │   ├── page.tsx            ← Lista de organizaciones
│   │   │   │   ├── new/page.tsx        ← Crear organización (formulario multi-step)
│   │   │   │   └── [id]/page.tsx       ← Detalle de organización + miembros
│   │   │   ├── members/page.tsx        ← Listado de miembros
│   │   │   └── settings/
│   │   │       └── profile/page.tsx    ← Editar perfil
│   │   └── admin/
│   │       ├── layout.tsx              ← Layout admin con nav
│   │       ├── page.tsx                ← Métricas globales
│   │       ├── users/
│   │       │   ├── page.tsx            ← Tabla de usuarios
│   │       │   └── [id]/page.tsx       ← Detalle + acciones (suspender, etc.)
│   │       ├── organizations/
│   │       │   ├── page.tsx            ← Lista de workspaces
│   │       │   └── [id]/page.tsx       ← Detalle de organización
│   │       └── audit-logs/page.tsx     ← Log de acciones
│   └── api/
│       ├── admin/
│       │   ├── stats/route.ts          ← GET métricas globales
│       │   ├── users/route.ts          ← GET lista usuarios
│       │   └── audit-logs/route.ts     ← GET audit logs
│       ├── organizations/
│       │   └── route.ts                ← GET lista + POST crear org
│       └── user/
│           └── me/route.ts             ← GET + PATCH perfil
├── components/area3/
│   ├── Sidebar.tsx                     ← Navegación lateral
│   ├── DashboardHeader.tsx             ← Header con ContextSwitcher
│   ├── ContextSwitcher.tsx             ← Selector Personal / Organización
│   └── DashboardShell.tsx              ← Wrapper client (gestiona móvil)
├── store/
│   └── orgStore.ts                     ← Zustand: org activa, perfil, preferencias
└── lib/area3/
    ├── mock-data.ts                    ← Todos los datos ficticios centralizados
    └── index.ts                        ← Re-export
```

---

## Cómo ejecutar en local

```bash
# Desde la raíz del proyecto
npm install
cp .env.example .env.local   # Rellenar DATABASE_URL y CLERK_* cuando estén disponibles
npm run dev
# → http://localhost:3000/dashboard
# → http://localhost:3000/admin
```

---

## Datos mock — cómo sustituirlos por datos reales

Todos los datos ficticios están centralizados en [`src/lib/area3/mock-data.ts`](src/lib/area3/mock-data.ts).

Cuando Área 1 entregue el schema de BD y las credenciales de Neon:

1. Cada `route.ts` importa de `mock-data.ts` → **sustituir por queries Drizzle**.
2. Los layouts de `dashboard` y `admin` tienen un `TODO` para añadir `getCurrentAccount()` + redirect.
3. El `orgStore.ts` de Zustand carga datos desde las APIs → cuando las APIs devuelvan datos reales, el store se actualiza automáticamente.

---

## Coordinación con otras áreas

| Área | Dependencia |
|------|------------|
| **Área 1** | Schema DB (`users`, `workspaces`, `workspaceMembers`), middleware Clerk, `getCurrentAccount()` |
| **Área 2** | Tras login redirige a `/dashboard`; no tocar `(auth)/` ni `/api/webhooks/clerk` |

> ⚠️ **No tocar**: rutas `(marketing)`, `(auth)`, `/api/webhooks/clerk` — son responsabilidad de Área 2.

---

## Checklist de tareas (Dosier)

### Bloque A · Dashboard usuario
- [x] 2.7 Layout con sidebar y header responsive
- [x] 2.8 Página `/dashboard` con métricas y actividad
- [x] 2.9 Gestión de perfil (`/dashboard/settings/profile`)
- [ ] 2.10 Preferencias (tema, idioma, notificaciones) — pendiente
- [ ] 2.11 Vista de suscripción — pendiente
- [ ] 2.12 Gestión de sesiones — pendiente

### Bloque B · Organizaciones
- [x] 2.13 Crear organización (formulario multi-step)
- [x] 2.14 Dashboard de organización con miembros
- [x] 2.15 Gestión de miembros (listado)
- [ ] 2.16 Sistema de invitaciones por email — pendiente
- [x] 2.17 Selector de contexto (Personal / Org)

### Bloque C · Panel de Admin
- [x] 2.18 Layout `/admin` con navegación
- [x] 2.19 Dashboard admin con métricas
- [x] 2.20 Gestión de usuarios (tabla + detalle)
- [x] 2.21 Gestión de organizaciones (lista + detalle)
- [x] 2.22 Audit logs (tabla)
