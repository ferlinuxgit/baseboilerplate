"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppStore } from "@/store/orgStore";
import { useState } from "react";
import { User, Check } from "lucide-react";
import Image from "next/image";

// Esquema de validación del formulario
const profileSchema = z.object({
  name: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(50, "El nombre no puede superar 50 caracteres"),
  bio: z.string().max(200, "La bio no puede superar 200 caracteres").optional(),
  avatarUrl: z
    .string()
    .url("Debe ser una URL válida")
    .or(z.literal(""))
    .optional(),
});

type ProfileForm = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const { user, updateProfile } = useAppStore();
  const [saved, setSaved] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name,
      bio: user.bio,
      avatarUrl: user.avatarUrl,
    },
  });

  // Guarda en el store y llama al endpoint mock /api/user/me.
  async function onSubmit(data: ProfileForm) {
    const response = await fetch("/api/user/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      return;
    }

    const payload = await response.json();
    updateProfile(payload.data);
    setSaved(true);
    reset(data); // El formulario ya no estará dirty
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      {/* Cabecera */}
      <div>
        <h1 className="text-2xl font-bold text-white">Perfil</h1>
        <p className="text-gray-400 text-sm mt-1">
          Actualiza tu información personal
        </p>
      </div>

      {/* Card del formulario */}
      <div className="rounded-xl bg-gray-900 border border-gray-800 p-6">
        {/* Avatar Preview */}
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-800">
          {user.avatarUrl ? (
            <Image
              src={user.avatarUrl}
              alt={user.name}
              width={72}
              height={72}
              className="rounded-full bg-gray-700 ring-2 ring-gray-700"
            />
          ) : (
            <div className="flex items-center justify-center w-[72px] h-[72px] rounded-full bg-blue-600 font-bold text-xl ring-2 ring-gray-700">
              {user.name[0]}
            </div>
          )}
          <div>
            <p className="font-semibold text-white">{user.name}</p>
            <p className="text-sm text-gray-400">{user.email}</p>
            <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-blue-500/20 text-blue-400 font-medium capitalize">
              {user.role}
            </span>
          </div>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Nombre completo
            </label>
            <input
              id="input-name"
              {...register("name")}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="Tu nombre"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
            )}
          </div>

          {/* Email (solo lectura) */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Email <span className="text-gray-500 font-normal">(solo lectura)</span>
            </label>
            <input
              value={user.email}
              readOnly
              className="w-full bg-gray-800/50 border border-gray-700/50 rounded-lg px-4 py-2.5 text-gray-500 text-sm cursor-not-allowed"
            />
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Bio <span className="text-gray-500 font-normal">(opcional)</span>
            </label>
            <textarea
              id="input-bio"
              {...register("bio")}
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
              placeholder="Cuéntanos algo sobre ti..."
            />
            {errors.bio && (
              <p className="mt-1 text-xs text-red-400">{errors.bio.message}</p>
            )}
          </div>

          {/* URL del avatar */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              URL del avatar <span className="text-gray-500 font-normal">(opcional)</span>
            </label>
            <input
              id="input-avatar-url"
              {...register("avatarUrl")}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="https://api.dicebear.com/..."
            />
            {errors.avatarUrl && (
              <p className="mt-1 text-xs text-red-400">{errors.avatarUrl.message}</p>
            )}
          </div>

          {/* Botón guardar */}
          <div className="flex items-center gap-3 pt-2">
            <button
              id="btn-save-profile"
              type="submit"
              disabled={!isDirty && !saved}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold transition shadow-lg shadow-blue-900/20"
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4" />
                  Guardado
                </>
              ) : (
                <>
                  <User className="w-4 h-4" />
                  Guardar cambios
                </>
              )}
            </button>

            {saved && (
              <span className="text-xs text-green-400 animate-fade-in font-medium">
                ✓ Cambios guardados
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
