"use client";

import Image from "next/image";
import {
  Sparkles,
  ShieldCheck,
  GraduationCap,
  Globe,
  ArrowRight,
  Clock,
} from "lucide-react";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const bulletIcons = [GraduationCap, ShieldCheck, Globe] as const;

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-transparent to-transparent"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
        {/* Columna izquierda: propuesta de valor */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-primary shadow-sm ring-1 ring-primary/20">
            <Sparkles className="h-4 w-4 text-accent" />
            {t.hero.badge}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-darkText sm:text-5xl lg:text-6xl">
            {t.hero.titleStart}{" "}
            <span className="text-primary">{t.hero.titleHighlight}</span>{" "}
            {t.hero.titleEnd}
          </h1>

          <p className="mt-6 max-w-xl text-lg text-gray-600">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#capacitaciones"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-colors hover:bg-primary/90"
            >
              <GraduationCap className="h-4 w-4" />
              {t.hero.ctaCourses}
              <ArrowRight className="h-4 w-4" />
            </a>
            <WhatsAppButton
              message={t.hero.whatsappMessage}
              variant="dark"
              size="lg"
            />
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-gray-200/70 pt-8 sm:gap-6">
            {t.hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xl font-extrabold text-primary sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs text-gray-500 sm:text-sm">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Columna derecha: tarjeta visual institucional con isotipo */}
        <div className="relative">
          <div className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary to-[#2f7d7b] p-8 text-white shadow-2xl shadow-primary/20">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
            <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-accent/15" />

            <div className="relative flex h-48 items-center justify-center rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
              <Image
                src="/images/isotipo-buho.png"
                alt="Isotipo Genial Smile Care"
                width={496}
                height={700}
                priority
                className="h-36 w-auto drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)]"
              />
            </div>

            <div className="relative mt-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white/95">
                <Clock className="h-3.5 w-3.5 text-accent" />
                {t.hero.cardBadge}
              </div>
              <h2 className="mt-3 text-xl font-bold">{t.hero.cardTitle}</h2>
              <p className="mt-1 text-sm text-white/85">{t.hero.cardDesc}</p>
            </div>

            <ul className="relative mt-6 space-y-3">
              {t.hero.cardBullets.map((bullet, idx) => {
                const Icon = bulletIcons[idx] ?? ShieldCheck;
                return (
                  <li key={bullet} className="flex items-center gap-3 text-sm">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20">
                      <Icon className="h-4 w-4" />
                    </span>
                    {bullet}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
