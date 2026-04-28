import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Política de privacidad — Universal Boilerplate",
  description: "Cómo recopilamos, usamos y protegemos tus datos personales.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 space-y-10">
      <div className="space-y-4">
        <Badge variant="secondary">Legal</Badge>
        <h1 className="text-4xl font-semibold tracking-[-0.03em]">Política de privacidad</h1>
        <p className="text-sm text-muted-foreground">Última actualización: abril 2025</p>
      </div>

      <div className="space-y-8 text-sm leading-7 text-muted-foreground">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">1. Responsable del tratamiento</h2>
          <p>
            Universal Boilerplate es el responsable del tratamiento de los datos personales
            recogidos a través de este Servicio, de acuerdo con el Reglamento General de Protección
            de Datos (RGPD) y la legislación española aplicable.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">2. Datos que recopilamos</h2>
          <p>Recopilamos los siguientes tipos de datos:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong className="text-foreground">Datos de cuenta:</strong> nombre, dirección de
              correo electrónico y contraseña cifrada al registrarte.
            </li>
            <li>
              <strong className="text-foreground">Datos de uso:</strong> páginas visitadas, acciones
              realizadas y preferencias dentro del Servicio.
            </li>
            <li>
              <strong className="text-foreground">Datos técnicos:</strong> dirección IP, tipo de
              navegador y sistema operativo, con fines de seguridad y análisis.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">3. Finalidad del tratamiento</h2>
          <p>Utilizamos tus datos para:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Gestionar tu cuenta y prestarte el Servicio.</li>
            <li>Enviarte comunicaciones relacionadas con el Servicio.</li>
            <li>Mejorar la experiencia del usuario y la seguridad de la plataforma.</li>
            <li>Cumplir con nuestras obligaciones legales.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">4. Base legal</h2>
          <p>
            El tratamiento de tus datos se basa en la ejecución del contrato de servicio (art. 6.1.b
            RGPD) y, cuando aplica, en tu consentimiento explícito (art. 6.1.a RGPD).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">5. Conservación de datos</h2>
          <p>
            Conservamos tus datos mientras mantengas una cuenta activa y durante el período
            necesario para cumplir con obligaciones legales. Puedes solicitar la eliminación de tu
            cuenta en cualquier momento.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">6. Tus derechos</h2>
          <p>
            Tienes derecho a acceder, rectificar, suprimir, oponerte y limitar el tratamiento de tus
            datos. Para ejercerlos, contacta con nosotros en:{" "}
            <a
              href="mailto:privacidad@tudominio.com"
              className="text-primary underline underline-offset-4"
            >
              privacidad@tudominio.com
            </a>
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">7. Proveedores terceros</h2>
          <p>
            Usamos Clerk para la gestión de identidad y autenticación, y Stripe / PayPal para el
            procesamiento de pagos. Estos proveedores tienen sus propias políticas de privacidad y
            actúan como encargados del tratamiento bajo contratos de protección de datos.
          </p>
        </section>
      </div>
    </div>
  );
}
