"use client";

import { useState } from "react";
import {
  Scale,
  Landmark,
  Building2,
  ClipboardCheck,
  Users,
  CheckCircle2,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import {
  mockResolutions,
  mockChecklistRegions,
  mockAuditServices,
} from "@/components/mock/data";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import type { IChecklistRegion, IResolution } from "@/types";
import type { LucideIcon } from "lucide-react";

interface IInspeccionSectionProps {
  resolutions?: IResolution[];
  checklistRegions?: IChecklistRegion[];
}

const auditIcons: Record<string, LucideIcon> = {
  "clipboard-check": ClipboardCheck,
  users: Users,
};

export default function InspeccionSection({
  resolutions = mockResolutions,
  checklistRegions = mockChecklistRegions,
}: IInspeccionSectionProps) {
  const [activeLevel, setActiveLevel] = useState<"Departamental" | "Municipal">(
    "Departamental"
  );

  const regionsByLevel = checklistRegions.filter(
    (region) => region.level === activeLevel
  );
  const [selectedRegionId, setSelectedRegionId] = useState<string>(
    checklistRegions[0]?._id ?? ""
  );

  const activeRegion =
    regionsByLevel.find((r) => r._id === selectedRegionId) ?? regionsByLevel[0];

  const handleLevelChange = (level: "Departamental" | "Municipal") => {
    setActiveLevel(level);
    const first = checklistRegions.find((r) => r.level === level);
    if (first) setSelectedRegionId(first._id);
  };

  return (
    <section
      id="auditoria"
      className="scroll-mt-16 bg-primary/[0.04] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Encabezado principal */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-accent shadow-sm ring-1 ring-accent/25">
            Normativa Colombiana · Auditoría Interna
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-darkText sm:text-4xl">
            Prepara tu consultorio para pasar inspección sin sanciones
          </h2>
          <p className="mt-4 text-gray-600">
            Respaldamos a consultorios, clínicas y laboratorios odontológicos en
            el cumplimiento de las resoluciones nacionales y los criterios de
            las Secretarías de Salud Departamentales y Municipales.
          </p>
        </div>

        {/* Bloque 1: Resoluciones Nacionales Colombianas */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Scale className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-xl font-bold text-darkText">
                Resoluciones Nacionales Colombianas
              </h3>
              <p className="text-xs text-gray-500">
                Marco normativo clave para consultorios, clínicas y laboratorios
                odontológicos.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {resolutions.map((res) => (
              <article
                key={res._id}
                className="flex flex-col rounded-2xl border border-gray-100 bg-white/95 p-6 shadow-sm transition hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                    {res.code}
                  </span>
                  <span className="text-[11px] font-medium text-gray-400">
                    {res.entity}
                  </span>
                </div>

                <h4 className="mt-4 text-base font-bold text-darkText">
                  {res.title}
                </h4>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {res.appliesTo.map((target) => (
                    <span
                      key={target}
                      className="rounded-md bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent"
                    >
                      {target}
                    </span>
                  ))}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-gray-600">
                  {res.summary}
                </p>

                <ul className="mt-4 flex-1 space-y-2 border-t border-gray-100 pt-4">
                  {res.keyRequirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2 text-xs text-gray-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      {req}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Bloque 2: Lista de Chequeo por Secretaría de Salud (Departamental / Municipal) */}
        <div className="mt-16 rounded-3xl border border-primary/15 bg-white/95 p-6 shadow-sm sm:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent">
                <ShieldCheck className="h-4 w-4" />
                Evita sanciones y cierres
              </span>
              <h3 className="mt-2 text-2xl font-extrabold text-darkText">
                Lista de chequeo por Secretaría de Salud
              </h3>
              <p className="mt-1 text-sm text-gray-600">
                Consulta los puntos clave evaluados en inspecciones
                departamentales y municipales.
              </p>
            </div>

            {/* Selector Departamental / Municipal */}
            <div
              role="tablist"
              aria-label="Nivel de Secretaría de Salud"
              className="inline-flex self-start rounded-full border border-gray-200 bg-surface p-1"
            >
              {(["Departamental", "Municipal"] as const).map((level) => {
                const isActive = level === activeLevel;
                return (
                  <button
                    key={level}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleLevelChange(level)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                      isActive
                        ? "bg-primary text-white shadow-sm"
                        : "text-gray-600 hover:text-darkText"
                    }`}
                  >
                    {level === "Departamental" ? (
                      <Landmark className="h-3.5 w-3.5" />
                    ) : (
                      <Building2 className="h-3.5 w-3.5" />
                    )}
                    {level}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.4fr]">
            {/* Listado de departamentos / municipios */}
            <div className="space-y-2.5">
              {regionsByLevel.map((region) => {
                const isSelected = region._id === activeRegion._id;
                return (
                  <button
                    key={region._id}
                    type="button"
                    onClick={() => setSelectedRegionId(region._id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                      isSelected
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-gray-100 bg-surface/70 hover:border-primary/30 hover:bg-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <MapPin
                        className={`h-4 w-4 shrink-0 ${
                          isSelected ? "text-primary" : "text-gray-400"
                        }`}
                      />
                      <span>
                        <span className="block text-sm font-bold text-darkText">
                          {region.name}
                        </span>
                        <span className="block text-[11px] text-gray-500">
                          {region.level}
                        </span>
                      </span>
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        region.status === "Disponible"
                          ? "bg-primary/15 text-primary"
                          : "bg-gray-200/80 text-gray-600"
                      }`}
                    >
                      {region.status}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Panel de puntos de verificación de la región activa */}
            <div className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-surface/80 p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {activeRegion.level} · {activeRegion.name}
                  </span>
                  <span className="text-xs text-gray-500">
                    {activeRegion.authority}
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {activeRegion.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-gray-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA para departamentos/municipios no listados */}
              <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-accent/30 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium text-darkText sm:text-sm">
                  ¿Tu departamento o municipio no está en el listado y quieres
                  conocer su lista de chequeo?
                </p>
                <WhatsAppButton
                  message="Hola Genial Smile Care, mi departamento o municipio no está en el listado de la lista de chequeo de Secretaría de Salud y me gustaría conocerla. ¿Me pueden orientar?"
                  size="sm"
                  className="shrink-0"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bloque 3: Servicios de Auditoría Interna y Capacitación para Auxiliares */}
        <div className="mt-16">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="text-2xl font-extrabold text-darkText sm:text-3xl">
              Auditoría interna y capacitación para tu equipo
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Revisamos administrativa y operativamente tu consultorio para
              asegurar que cumpla la normativa antes de la visita oficial.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {mockAuditServices.map((service) => {
              const Icon = auditIcons[service.icon] ?? ClipboardCheck;
              return (
                <article
                  key={service._id}
                  className="flex flex-col rounded-2xl border border-gray-100 bg-white/95 p-8 shadow-sm transition hover:border-primary/30 hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                      <Icon className="h-7 w-7" />
                    </span>
                    <div>
                      <h4 className="text-lg font-bold text-darkText">
                        {service.title}
                      </h4>
                      <p className="text-xs text-gray-500">{service.target}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-gray-600">
                    {service.description}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
                    <span className="text-xs font-medium text-gray-500">
                      Modalidad / Duración: {service.duration}
                    </span>
                    <WhatsAppButton
                      message={`Hola Genial Smile Care, me interesa el servicio de ${service.title} para mi consultorio. ¿Me compartes más información?`}
                      size="sm"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
