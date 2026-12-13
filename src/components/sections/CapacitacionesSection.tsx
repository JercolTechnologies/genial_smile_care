"use client";

import { useState } from "react";
import {
  ShieldAlert,
  FlaskConical,
  HeartPulse,
  HeartHandshake,
  Sparkles,
  Video,
  Clock,
  CheckCircle2,
  PlayCircle,
  Wrench,
  FileCheck2,
} from "lucide-react";
import { mockCourses, mockInstrumentales } from "@/components/mock/data";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import type { ICourse, IInstrumental, InstrumentalCategory } from "@/types";
import type { LucideIcon } from "lucide-react";

interface ICapacitacionesSectionProps {
  courses?: ICourse[];
  instrumentales?: IInstrumental[];
}

const courseIcons: Record<string, LucideIcon> = {
  shield: ShieldAlert,
  flask: FlaskConical,
  "heart-pulse": HeartPulse,
  "heart-handshake": HeartHandshake,
  sparkles: Sparkles,
  video: Video,
};

const instrumentalCategories: InstrumentalCategory[] = [
  "Diagnóstico y Examen",
  "Operatoria Dental",
  "Acabado y Pulido",
  "Periodoncia e Higiene",
  "Cirugía Básica",
];

function formatCOP(value: number) {
  return `$${value.toLocaleString("es-CO")}`;
}

export default function CapacitacionesSection({
  courses = mockCourses,
  instrumentales = mockInstrumentales,
}: ICapacitacionesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<InstrumentalCategory>(
    "Acabado y Pulido"
  );

  const laborCourses = courses.filter(
    (course) => course.category === "Vinculación Laboral"
  );
  const instrumentalCourse = courses.find(
    (course) => course.category === "Capacitación Clínica"
  );
  const filteredInstrumentales = instrumentales.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section
      id="capacitaciones"
      className="bg-white/40 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Encabezado: Cursos de Certificación Laboral */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-accent shadow-sm ring-1 ring-accent/25">
            Educación · Plataforma 24/7
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-darkText sm:text-4xl">
            Cursos de certificación para vinculación laboral
          </h2>
          <p className="mt-4 text-gray-600">
            Accede en cualquier momento a nuestra plataforma virtual 24/7 y
            obtén tus certificados de formación continua exigidos en el sector
            salud en Colombia por solo{" "}
            <strong className="font-bold text-primary">$19.900 COP</strong> cada
            uno.
          </p>
        </div>

        {/* Grid de cursos de vinculación laboral */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {laborCourses.map((course) => {
            const Icon = courseIcons[course.icon] ?? ShieldAlert;
            return (
              <article
                key={course._id}
                className="group flex flex-col rounded-2xl border border-gray-100 bg-white/95 p-6 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="text-right">
                    <span className="block text-xl font-extrabold text-primary">
                      {formatCOP(course.price)}{" "}
                      <span className="text-xs font-semibold text-gray-400">
                        {course.currency}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-gray-500">
                      <Clock className="h-3 w-3 text-accent" />
                      {course.durationHours} horas · 24/7
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 text-lg font-bold text-darkText">
                  {course.title}
                </h3>

                {course.resolutionRef && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                    <FileCheck2 className="h-3.5 w-3.5 shrink-0" />
                    {course.resolutionRef}
                  </p>
                )}

                <p className="mt-3 text-sm text-gray-600">
                  {course.description}
                </p>

                <ul className="mt-4 flex-1 space-y-2 border-t border-gray-100 pt-4">
                  {course.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-xs text-gray-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      {topic}
                    </li>
                  ))}
                </ul>

                <WhatsAppButton
                  message={`Hola Genial Smile Care, me interesa el curso de ${course.title} (${formatCOP(course.price)} ${course.currency}) en la plataforma 24/7. ¿Me compartes la información para inscribirme?`}
                  fullWidth
                  className="mt-6"
                />
              </article>
            );
          })}
        </div>

        {/* Sub-bloque: Capacitación de Organización de Instrumentales + Video y Guía Visual */}
        <div
          id="instrumentales"
          className="mt-20 scroll-mt-24 rounded-3xl border border-primary/15 bg-white/95 p-6 shadow-sm sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent">
                <Video className="h-3.5 w-3.5" />
                Capacitación Clínica + Video
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-darkText sm:text-3xl">
                {instrumentalCourse?.title ??
                  "Organización de Instrumentales Odontológicos"}
              </h3>
              <p className="mt-3 text-gray-600">
                {instrumentalCourse?.description ??
                  "Aprende la clasificación, secuencia de uso, armado de bandejas y alistamiento de esterilización del instrumental odontológico con apoyo audiovisual."}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-primary ring-1 ring-primary/20">
                  Valor:{" "}
                  {formatCOP(instrumentalCourse?.price ?? 19900)} COP
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-medium text-gray-600">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  {instrumentalCourse?.platformAccess ??
                    "Plataforma 24/7 · Incluye video"}
                </span>
              </div>

              <WhatsAppButton
                message="Hola Genial Smile Care, me interesa la capacitación en Organización de Instrumentales Odontológicos. ¿Me podrías dar más información?"
                size="lg"
                className="mt-6"
              />
            </div>

            {/* Contenedor de video demostrativo (muestra video real de Supabase Storage si existe) */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-darkText via-darkText to-[#244e4d] text-white shadow-lg">
              {instrumentalCourse?.videoUrl ? (
                <video
                  src={instrumentalCourse.videoUrl}
                  controls
                  playsInline
                  className="aspect-video w-full object-cover"
                />
              ) : (
                <div className="relative p-8">
                  <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/20" />
                  <div className="relative flex flex-col items-center justify-center py-6 text-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/90 text-white shadow-lg shadow-primary/40">
                      <PlayCircle className="h-9 w-9" />
                    </span>
                    <p className="mt-4 text-base font-bold">
                      Video: Instrumentales Odontológicos
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-white/75">
                      Demostración práctica de organización de bandejas,
                      limpieza, empaque y esterilización paso a paso.
                    </p>
                    <span className="mt-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90">
                      Espacio reservado para video oficial
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Listado interactivo de instrumentales por categoría */}
          <div className="mt-10 border-t border-gray-100 pt-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="flex items-center gap-2 text-lg font-bold text-darkText">
                  <Wrench className="h-5 w-5 text-primary" />
                  Guía didáctica de instrumentales por categoría
                </h4>
                <p className="mt-1 text-xs text-gray-500">
                  Explora cada grupo para ver su función clínica y recomendación
                  de organización en bandeja.
                </p>
              </div>
            </div>

            {/* Tabs de categoría */}
            <div className="mt-5 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap">
              {instrumentalCategories.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                      isActive
                        ? "bg-primary text-white shadow-sm shadow-primary/30"
                        : "bg-surface text-gray-600 hover:bg-primary/10 hover:text-primary"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Fichas visuales de instrumentales */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredInstrumentales.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-surface/90 transition hover:border-primary/30 hover:bg-white hover:shadow-sm"
                >
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-36 w-full object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h5 className="font-bold text-darkText">{item.name}</h5>
                      {item.step != null && (
                        <span className="shrink-0 rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-bold text-accent">
                          Paso {item.step}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-gray-600">
                      {item.function}
                    </p>
                    <p className="mt-3 border-t border-gray-200/70 pt-3 text-[11px] text-primary">
                      <strong className="font-semibold">Organización:</strong>{" "}
                      {item.organizationTip}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
