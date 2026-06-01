"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Building2, ArrowRight, ArrowLeft, Check } from "lucide-react";
import { useAppStore } from "@/store/orgStore";

// Esquema de validación
const orgSchema = z.object({
  name: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(50, "El nombre no puede superar 50 caracteres"),
  slug: z
    .string()
    .min(2, "El slug debe tener al menos 2 caracteres")
    .max(30, "El slug no puede superar 30 caracteres")
    .regex(/^[a-z0-9-]+$/, "Solo letras minúsculas, números y guiones"),
});

type OrgForm = z.infer<typeof orgSchema>;

const steps = ["Información básica", "Confirmación"];

export default function NewOrganizationPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [done, setDone] = useState(false);
  const router = useRouter();
  const { addOrganization, setActiveOrg } = useAppStore();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<OrgForm>({
    resolver: zodResolver(orgSchema),
  });

  const formValues = watch();

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const name = e.target.value;
    const slug = name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");
    setValue("slug", slug);
  }

  function nextStep() {
    setCurrentStep(1);
  }

  async function onSubmit(data: OrgForm) {
    const response = await fetch("/api/organizations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      return;
    }

    const payload = await response.json();
    const newOrg = payload.data;

    addOrganization(newOrg);
    setActiveOrg(newOrg.id);
    setDone(true);

    setTimeout(() => router.push(`/dashboard/organizations/${newOrg.id}`), 1500);
  }

  if (done) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 mb-4">
          <Check className="w-8 h-8 text-green-400" />
        </div>
        <h2 className="text-xl font-bold text-white">¡Organización creada!</h2>
        <p className="text-gray-400 text-sm mt-2">Redirigiendo a tu nueva organización...</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Crear organización</h1>
        <p className="text-gray-400 text-sm mt-1">
          Paso {currentStep + 1} de {steps.length}
        </p>
      </div>

      <div className="flex items-center gap-2">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-2 flex-1">
            <div
              className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold transition-all ${
                index <= currentStep
                  ? "bg-blue-600 text-white"
                  : "bg-gray-800 text-gray-500"
              }`}
            >
              {index < currentStep ? <Check className="w-3.5 h-3.5" /> : index + 1}
            </div>
            <span
              className={`text-sm ${
                index === currentStep ? "text-white font-medium" : "text-gray-500"
              }`}
            >
              {step}
            </span>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-px ${index < currentStep ? "bg-blue-600" : "bg-gray-800"}`} />
            )}
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-gray-900 border border-gray-800 p-6">
        {currentStep === 0 ? (
          <div className="space-y-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-purple-500/20">
                <Building2 className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h2 className="font-semibold text-white">Información básica</h2>
                <p className="text-xs text-gray-400">Nombre y slug de la organización</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Nombre de la organización
              </label>
              <input
                id="input-org-name"
                {...register("name")}
                onChange={handleNameChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Acme Corp"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Slug <span className="text-gray-500 font-normal">(ID único en la URL)</span>
              </label>
              <div className="flex items-center bg-gray-800 border border-gray-700 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 transition">
                <span className="px-3 text-gray-500 text-sm border-r border-gray-700 py-2.5 bg-gray-800/50">
                  app.com/
                </span>
                <input
                  id="input-org-slug"
                  {...register("slug")}
                  className="flex-1 bg-transparent px-3 py-2.5 text-white text-sm focus:outline-none"
                  placeholder="acme-corp"
                />
              </div>
              {errors.slug && (
                <p className="mt-1 text-xs text-red-400">{errors.slug.message}</p>
              )}
            </div>

            <button
              id="btn-next-step"
              type="button"
              onClick={handleSubmit(nextStep)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition"
            >
              Siguiente
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <h2 className="font-semibold text-white mb-1">Confirma los datos</h2>
              <p className="text-xs text-gray-400">Revisa la información antes de crear</p>
            </div>

            <div className="space-y-3 bg-gray-800/50 rounded-lg p-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Nombre</span>
                <span className="text-white font-medium">{formValues.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Slug</span>
                <span className="text-white font-mono">/{formValues.slug}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setCurrentStep(0)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-white text-sm font-medium transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Atrás
              </button>
              <button
                id="btn-create-org"
                type="button"
                onClick={handleSubmit(onSubmit)}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-green-600 hover:bg-green-500 text-white font-semibold text-sm transition shadow-lg shadow-green-900/20"
              >
                <Check className="w-4 h-4" />
                Crear organización
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
