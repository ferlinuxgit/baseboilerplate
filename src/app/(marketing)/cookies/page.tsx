import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Política de cookies — Universal Boilerplate",
  description: "Información sobre el uso de cookies en Universal Boilerplate.",
};

export default function CookiesPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 space-y-10">
      <div className="space-y-4">
        <Badge variant="secondary">Legal</Badge>
        <h1 className="text-4xl font-semibold tracking-[-0.03em]">Política de cookies</h1>
        <p className="text-sm text-muted-foreground">Última actualización: abril 2025</p>
      </div>

      <div className="space-y-8 text-sm leading-7 text-muted-foreground">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">¿Qué son las cookies?</h2>
          <p>
            Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando
            visitas un sitio web. Nos permiten recordar tus preferencias y mejorar tu experiencia de
            uso.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Cookies que utilizamos</h2>

          <div className="rounded-2xl border border-border/70 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/50">
                <tr>
                  <th className="px-4 py-3 font-semibold text-foreground">Tipo</th>
                  <th className="px-4 py-3 font-semibold text-foreground">Finalidad</th>
                  <th className="px-4 py-3 font-semibold text-foreground">Duración</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                <tr>
                  <td className="px-4 py-3 font-medium text-foreground">Esenciales</td>
                  <td className="px-4 py-3">Sesión de usuario y seguridad</td>
                  <td className="px-4 py-3">Sesión</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-foreground">Funcionales</td>
                  <td className="px-4 py-3">Preferencias de idioma y tema</td>
                  <td className="px-4 py-3">1 año</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-foreground">Analíticas</td>
                  <td className="px-4 py-3">Estadísticas de uso anónimas</td>
                  <td className="px-4 py-3">2 años</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Cookies de terceros</h2>
          <p>
            Utilizamos servicios de terceros que también pueden instalar cookies en tu dispositivo:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong className="text-foreground">Clerk:</strong> gestión de sesiones de
              autenticación.
            </li>
            <li>
              <strong className="text-foreground">Stripe / PayPal:</strong> procesamiento seguro de
              pagos.
            </li>
          </ul>
          <p>
            Estos proveedores tienen sus propias políticas de cookies. Te recomendamos consultarlas.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Cómo controlar las cookies</h2>
          <p>
            Puedes configurar tu navegador para rechazar todas las cookies o para que te avise
            cuando se envíe una cookie. Ten en cuenta que deshabilitar las cookies esenciales puede
            afectar al funcionamiento del Servicio.
          </p>
          <p>
            La mayoría de navegadores permiten gestionar las cookies desde su configuración. Aquí
            tienes instrucciones para los más comunes:{" "}
            <a
              href="https://support.google.com/chrome/answer/95647"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4"
            >
              Chrome
            </a>
            ,{" "}
            <a
              href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4"
            >
              Firefox
            </a>
            ,{" "}
            <a
              href="https://support.apple.com/es-es/guide/safari/sfri11471/mac"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4"
            >
              Safari
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Contacto</h2>
          <p>
            Para cualquier duda sobre nuestra política de cookies, contáctanos en:{" "}
            <a
              href="mailto:legal@tudominio.com"
              className="text-primary underline underline-offset-4"
            >
              legal@tudominio.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
