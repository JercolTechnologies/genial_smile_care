"use client";

import Image from "next/image";
import { ShieldCheck, GraduationCap, HeartHandshake, MapPin } from "lucide-react";
import { siteConfig } from "@/components/mock/data";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const pillarIcons = [ShieldCheck, GraduationCap, HeartHandshake] as const;

export default function QuienesSomosSection() {
  const { t, lang } = useLanguage();

  return (
    <section
      id="quienes-somos"
      className="scroll-mt-16 bg-primary/[0.04] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.15fr] lg:items-center">
          {/* Identidad visual */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-darkText via-darkText to-[#244e4d] p-8 text-white shadow-xl sm:p-10">
            <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-primary/20" />
            <div className="absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-accent/15" />

            <div className="relative flex flex-col items-center text-center">
              <Image
                src="/images/isotipo-buho.png"
                alt="Isotipo búho-diente de Genial Smile Care"
                width={496}
                height={700}
                className="h-40 w-auto drop-shadow-[0_8px_18px_rgba(0,0,0,0.35)]"
              />
              <h3 className="mt-5 text-2xl font-extrabold">
                {siteConfig.brandName}
              </h3>
              <p className="mt-2 max-w-sm text-sm text-white/80">
                {lang === "EN"
                  ? "Training, regulatory compliance, and oral care with clinical judgment."
                  : siteConfig.slogan}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {t.quienesSomos.locationBadge}
              </span>
            </div>
          </div>

          {/* Historia y pilares */}
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-accent shadow-sm ring-1 ring-accent/25">
              {t.quienesSomos.badge}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-darkText sm:text-4xl">
              {t.quienesSomos.title}
            </h2>
            <p className="mt-4 text-gray-600">
              {lang === "EN" ? "At " : "En "}
              <strong>{siteConfig.brandName}</strong> {t.quienesSomos.body}
            </p>

            <div className="mt-7 space-y-4">
              {t.quienesSomos.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx] ?? ShieldCheck;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white/95 p-4 shadow-sm"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-darkText">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-gray-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <WhatsAppButton message={t.quienesSomos.whatsappMsg} size="md" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
