"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  Globe,
  GraduationCap,
  Video,
  ClipboardCheck,
  HeartHandshake,
  Laptop,
} from "lucide-react";

const serviceItems = [
  {
    label: "Cursos de Certificación",
    description: "$19.900 COP · Plataforma 24/7",
    href: "/#capacitaciones",
    icon: GraduationCap,
  },
  {
    label: "Instrumentales Odontológicos",
    description: "Video y guía visual paso a paso",
    href: "/#instrumentales",
    icon: Video,
  },
  {
    label: "Auditoría y Consultoría",
    description: "Checklist, resoluciones y auxiliares",
    href: "/#auditoria",
    icon: ClipboardCheck,
  },
  {
    label: "Promoción y Prevención",
    description: "Jornadas por etapa de la vida",
    href: "/#jornadas",
    icon: HeartHandshake,
  },
  {
    label: "Consultas Online",
    description: "Atención bilingüe (ES / EN)",
    href: "/#consultas-online",
    icon: Laptop,
  },
] as const;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [lang, setLang] = useState<"ES" | "EN">("ES");
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeAll = () => {
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <Link
          href="/#inicio"
          onClick={closeAll}
          className="flex shrink-0 items-center gap-2.5"
        >
          <Image
            src="/images/logo-genial-smile-care.png"
            alt="Logo de Genial Smile Care"
            width={400}
            height={460}
            priority
            className="h-10 w-auto logo-accent"
          />
          <span className="text-lg font-bold tracking-tight text-darkText">
            Genial Smile Care
          </span>
        </Link>

        {/* Menú desktop */}
        <ul className="hidden items-center gap-7 lg:flex">
          <li>
            <Link
              href="/#inicio"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-primary"
            >
              Inicio
            </Link>
          </li>

          {/* Desplegable de Servicios (hover + click + Escape) */}
          <li
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              aria-controls="servicios-desktop-menu"
              className={`inline-flex items-center gap-1.5 py-2 text-sm font-medium transition-colors ${
                servicesOpen
                  ? "text-primary"
                  : "text-gray-600 hover:text-primary"
              }`}
            >
              Servicios
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180 text-primary" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div
                id="servicios-desktop-menu"
                role="menu"
                className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-2"
              >
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-xl shadow-darkText/10 ring-1 ring-black/5">
                  {serviceItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={closeAll}
                        className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-surface"
                      >
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-darkText group-hover:text-primary">
                            {item.label}
                          </span>
                          <span className="block text-xs text-gray-500">
                            {item.description}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </li>

          <li>
            <Link
              href="/#productos"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-primary"
            >
              Productos
            </Link>
          </li>

          <li>
            <Link
              href="/#quienes-somos"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-primary"
            >
              Quiénes somos
            </Link>
          </li>
        </ul>

        {/* Acciones derecha desktop: CTA + selector ES/EN */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/#contacto"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-primary/25 transition-colors hover:bg-primary/90"
          >
            <Phone className="h-4 w-4" />
            Contáctanos
          </Link>

          <div
            role="group"
            aria-label="Selector de idioma"
            className="inline-flex items-center rounded-full border border-gray-200 bg-surface p-0.5 text-xs font-semibold"
          >
            <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-gray-400" />
            {(["ES", "EN"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === code
                    ? "bg-white text-primary shadow-sm"
                    : "text-gray-500 hover:text-darkText"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* Botón menú móvil */}
        <button
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          aria-expanded={mobileOpen}
          aria-label={
            mobileOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-darkText transition-colors hover:bg-surface lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Panel móvil */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden">
          <ul className="flex flex-col gap-1">
            <li>
              <Link
                href="/#inicio"
                onClick={closeAll}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-surface hover:text-primary"
              >
                Inicio
              </Link>
            </li>

            {/* Acordeón Servicios en móvil */}
            <li>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-surface hover:text-primary"
              >
                <span>Servicios</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileServicesOpen ? "rotate-180 text-primary" : ""
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <ul className="mt-1 space-y-1 border-l-2 border-primary/20 pl-3">
                  {serviceItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeAll}
                          className="flex items-start gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-surface"
                        >
                          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>
                            <span className="block text-sm font-semibold text-darkText">
                              {item.label}
                            </span>
                            <span className="block text-xs text-gray-500">
                              {item.description}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>

            <li>
              <Link
                href="/#productos"
                onClick={closeAll}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-surface hover:text-primary"
              >
                Productos
              </Link>
            </li>

            <li>
              <Link
                href="/#quienes-somos"
                onClick={closeAll}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-surface hover:text-primary"
              >
                Quiénes somos
              </Link>
            </li>
          </ul>

          {/* CTA + Idioma móvil */}
          <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4">
            <Link
              href="/#contacto"
              onClick={closeAll}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
            >
              <Phone className="h-4 w-4" />
              Contáctanos
            </Link>

            <div className="flex items-center justify-between px-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
                <Globe className="h-3.5 w-3.5" />
                Idioma
              </span>
              <div
                role="group"
                aria-label="Selector de idioma móvil"
                className="inline-flex rounded-full border border-gray-200 bg-surface p-0.5 text-xs font-semibold"
              >
                {(["ES", "EN"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      lang === code
                        ? "bg-white text-primary shadow-sm"
                        : "text-gray-500"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
