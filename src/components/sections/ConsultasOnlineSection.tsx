import { Globe, Laptop, CheckCircle2, CalendarClock } from "lucide-react";
import { mockOnlineConsultation } from "@/components/mock/data";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function ConsultasOnlineSection() {
  return (
    <section
      id="consultas-online"
      className="scroll-mt-16 bg-white/40 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-3xl border border-primary/15 bg-white/95 shadow-sm">
          <div className="grid lg:grid-cols-[1.2fr_0.9fr]">
            {/* Columna izquierda: información */}
            <div className="p-8 sm:p-12">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-accent">
                <Globe className="h-3.5 w-3.5" />
                Atención Internacional · Español / English
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-darkText sm:text-4xl">
                {mockOnlineConsultation.title}
              </h2>

              <p className="mt-4 text-gray-600">
                {mockOnlineConsultation.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {mockOnlineConsultation.languages.map((language) => (
                  <span
                    key={language}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-bold text-primary"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    {language}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-medium text-gray-600 ring-1 ring-gray-200/80">
                  <CalendarClock className="h-3.5 w-3.5 text-accent" />
                  {mockOnlineConsultation.availability}
                </span>
              </div>

              <ul className="mt-7 space-y-3">
                {mockOnlineConsultation.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-gray-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <WhatsAppButton
                  message="Hola Genial Smile Care, me interesa una consulta odontológica online (Español / English). ¿Me compartes disponibilidad e información?"
                  size="lg"
                />
              </div>
            </div>

            {/* Columna derecha: tarjeta visual bilingüe */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-primary to-[#2f7d7b] p-8 text-white sm:p-12">
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10" />
              <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-accent/20" />

              <div className="relative">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                  <Laptop className="h-7 w-7 text-white" />
                </span>
                <h3 className="mt-6 text-2xl font-bold">
                  Care without borders / Atención sin fronteras
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  Orientación profesional desde Colombia para pacientes,
                  familias y equipos de salud en cualquier país, en tu idioma.
                </p>
              </div>

              <div className="relative mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/15 p-4 backdrop-blur-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">
                    Español
                  </p>
                  <p className="mt-1 text-xs text-white/90">
                    Valoración orientativa, prevención y asesoría clínica.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/15 p-4 backdrop-blur-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">
                    English
                  </p>
                  <p className="mt-1 text-xs text-white/90">
                    Online dental guidance &amp; preventive care for international
                    patients.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
