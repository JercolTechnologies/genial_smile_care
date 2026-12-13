"use client";

import { useState } from "react";
import {
  Baby,
  GraduationCap,
  User,
  HeartHandshake,
  Sparkles,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";
import { mockJornadas } from "@/components/mock/data";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import type { LucideIcon } from "lucide-react";

const jornadaIcons: Record<string, LucideIcon> = {
  baby: Baby,
  youth: GraduationCap,
  adult: User,
  senior: HeartHandshake,
  prevention: Sparkles,
};

export default function JornadasSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = mockJornadas[activeIndex];
  const ActiveIcon = jornadaIcons[active.icon] ?? Sparkles;

  return (
    <section
      id="jornadas"
      className="scroll-mt-16 bg-white/40 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-accent shadow-sm ring-1 ring-accent/25">
            Promoción y Prevención
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-darkText sm:text-4xl">
            Tratamientos odontológicos de promoción y prevención
          </h2>
          <p className="mt-4 text-gray-600">
            Programas preventivos, educación en higiene oral y jornadas
            comunitarias diseñadas para cada etapa de la vida.
          </p>
        </div>

        {/* Pestañas por público objetivo */}
        <div className="mt-10 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center">
          {mockJornadas.map((jornada, index) => {
            const TabIcon = jornadaIcons[jornada.icon] ?? Sparkles;
            const isActive = index === activeIndex;
            return (
              <button
                key={jornada._id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/30"
                    : "bg-white/90 text-gray-600 ring-1 ring-gray-200/70 hover:bg-primary/10 hover:text-primary"
                }`}
              >
                <TabIcon className="h-4 w-4" />
                {jornada.audience}
              </button>
            );
          })}
        </div>

        {/* Panel activo + lista de todas las jornadas */}
        <div className="mt-10 grid gap-8 rounded-3xl border border-primary/15 bg-white/95 p-6 shadow-sm sm:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
                  <ActiveIcon className="h-6 w-6" />
                </span>
                {active.schedule && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-medium text-primary ring-1 ring-primary/20">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {active.schedule}
                  </span>
                )}
              </div>

              <h3 className="mt-5 text-2xl font-extrabold text-darkText">
                {active.title}
              </h3>
              <p className="mt-3 text-gray-600">{active.description}</p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {active.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-gray-100 pt-6">
              <WhatsAppButton
                message={`Hola Genial Smile Care, me interesa recibir información sobre ${active.title} (${active.audience}). ¿Me pueden orientar?`}
                size="md"
              />
            </div>
          </div>

          <div className="grid gap-3">
            {mockJornadas.map((jornada, index) => {
              const CardIcon = jornadaIcons[jornada.icon] ?? Sparkles;
              return (
                <button
                  key={jornada._id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition ${
                    index === activeIndex
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-gray-100 bg-surface/70 hover:border-primary/30 hover:bg-white"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                      index === activeIndex
                        ? "bg-primary text-white"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    <CardIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-darkText">
                      {jornada.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {jornada.audience} · {jornada.schedule}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
