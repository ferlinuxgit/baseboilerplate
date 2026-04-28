import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Términos de servicio — Universal Boilerplate",
  description: "Lee nuestros términos de servicio antes de usar Universal Boilerplate.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 space-y-10">
      <div className="space-y-4">
        <Badge variant="secondary">Legal</Badge>
        <h1 className="text-4xl font-semibold tracking-[-0.03em]">Términos de servicio</h1>
        <p className="text-sm text-muted-foreground">Última actualización: abril 2025</p>
      </div>

      <div className="space-y-8 text-sm leading-7 text-muted-foreground">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">1. Aceptación de los términos</h2>
          <p>
            Al acceder o utilizar Universal Boilerplate ("el Servicio"), aceptas estar vinculado por
            estos Términos de Servicio. Si no estás de acuerdo con alguna parte de estos términos,
            no podrás acceder al Servicio.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">2. Uso del servicio</h2>
          <p>
            El Servicio está destinado a desarrolladores y equipos técnicos para construir
            aplicaciones web. Te comprometes a utilizarlo de manera legal y conforme a estos
            términos.
          </p>
          <p>
            No puedes usar el Servicio para actividades ilegales, maliciosas o que violen los
            derechos de terceros.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">3. Cuentas de usuario</h2>
          <p>
            Eres responsable de mantener la confidencialidad de tus credenciales y de todas las
            actividades que ocurran bajo tu cuenta. Notifícanos inmediatamente si detectas cualquier
            uso no autorizado.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">4. Propiedad intelectual</h2>
          <p>
            El Servicio y su contenido original son propiedad de Universal Boilerplate y están
            protegidos por las leyes de propiedad intelectual aplicables. El código fuente del
            boilerplate se distribuye bajo la licencia especificada en el repositorio.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">5. Limitación de responsabilidad</h2>
          <p>
            En ningún caso seremos responsables de daños indirectos, incidentales, especiales o
            consecuentes derivados del uso o la imposibilidad de uso del Servicio.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">6. Modificaciones</h2>
          <p>
            Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios
            entran en vigor en el momento de su publicación. El uso continuado del Servicio implica
            la aceptación de los nuevos términos.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">7. Contacto</h2>
          <p>
            Si tienes preguntas sobre estos Términos, contáctanos en:{" "}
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
