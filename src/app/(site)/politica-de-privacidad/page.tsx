import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/components/mock/data";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = {
  title: "Política de Privacidad | Genial Smile Care",
  description:
    "Política de tratamiento y protección de datos personales de Genial Smile Care conforme a la Ley 1581 de 2012 (Colombia).",
};

const sections = [
  {
    title: "1. Responsable del tratamiento",
    body: `${siteConfig.brandName}, con operación en ${siteConfig.location}, es responsable del tratamiento de los datos personales suministrados por usuarios, estudiantes, consultorios, clínicas, laboratorios y pacientes a través de esta plataforma web y sus canales oficiales de atención.`,
  },
  {
    title: "2. Datos personales que recolectamos",
    body: "Podemos recolectar datos de identificación y contacto suministrados voluntariamente por el titular, tales como nombre completo, número de documento (cuando se requiere emisión de certificados de formación continua), correo electrónico, número telefónico / WhatsApp, ciudad o departamento e información básica del consultorio o servicio solicitado.",
  },
  {
    title: "3. Finalidades del tratamiento",
    body: "Los datos recolectados se utilizan exclusivamente para: (a) gestionar inscripciones, acceso a la plataforma 24/7 y emisión de certificados de cursos de formación continua; (b) coordinar servicios de auditoría interna, listas de chequeo normativas y capacitaciones para auxiliares; (c) agendar y brindar consultas odontológicas o asesorías online en Español e Inglés; y (d) atender solicitudes, dudas o requerimientos recibidos por WhatsApp o correo electrónico.",
  },
  {
    title: "4. Derechos de los titulares (Ley 1581 de 2012)",
    body: "De conformidad con la normativa colombiana vigente de protección de datos personales (Ley 1581 de 2012 y Decreto 1377 de 2013), todo titular tiene derecho a: conocer, actualizar y rectificar sus datos personales; solicitar prueba de la autorización otorgada; ser informado sobre el uso dado a sus datos; revocar la autorización o solicitar la supresión de sus datos cuando no exista un deber legal o contractual que lo impida; y presentar quejas ante la Superintendencia de Industria y Comercio (SIC).",
  },
  {
    title: "5. Seguridad y confidencialidad",
    body: "Implementamos medidas técnicas y administrativas razonables para proteger la información personal contra acceso no autorizado, pérdida, alteración o uso indebido. No comercializamos, vendemos ni cedemos datos personales a terceros con fines publicitarios sin autorización previa y expresa del titular.",
  },
  {
    title: "6. Canales de atención para consultas y reclamos",
    body: `Para ejercer tus derechos de acceso, actualización, rectificación o supresión de datos personales, puedes comunicarte a través de nuestro correo ${siteConfig.email} o nuestra línea oficial de WhatsApp ${siteConfig.phoneDisplay}.`,
  },
  {
    title: "7. Vigencia y modificaciones",
    body: "La presente Política de Privacidad rige a partir de su publicación en este sitio web y podrá ser actualizada cuando existan cambios normativos o en la prestación de nuestros servicios. Cualquier modificación sustancial será informada oportunamente por este mismo medio.",
  },
];

export default function PoliticaPrivacidadPage() {
  return (
    <main className="min-h-screen bg-primary/[0.04] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-[#3c918e]"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Link>

        <article className="mt-6 rounded-3xl border border-primary/15 bg-white/95 p-8 shadow-sm sm:p-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <ShieldCheck className="h-3.5 w-3.5" />
            Ley 1581 de 2012 · Colombia
          </span>

          <h1 className="mt-4 text-3xl font-extrabold text-darkText sm:text-4xl">
            Política de Privacidad y Tratamiento de Datos Personales
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            {siteConfig.brandName} · {siteConfig.location}
          </p>

          <div className="mt-8 space-y-7 border-t border-gray-100 pt-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-lg font-bold text-darkText">
                  {section.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-gray-100 bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold text-darkText">
                ¿Tienes alguna solicitud sobre tus datos personales?
              </p>
              <p className="mt-1 text-xs text-gray-600">
                Atendemos consultas y solicitudes de Habeas Data por nuestros
                canales oficiales.
              </p>
            </div>
            <WhatsAppButton
              message="Hola Genial Smile Care, tengo una consulta relacionada con la Política de Privacidad y el tratamiento de mis datos personales."
              size="sm"
              className="shrink-0"
            />
          </div>
        </article>
      </div>
    </main>
  );
}
