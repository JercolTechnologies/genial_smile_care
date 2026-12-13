"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const contactInfo = [
  { icon: Phone, label: "+57 311 340 3728", href: "tel:+573113403728" },
  {
    icon: Mail,
    label: "contacto@genialsmilecare.com",
    href: "mailto:contacto@genialsmilecare.com",
  },
  { icon: MapPin, label: "Córdoba, Colombia" },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "#",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    name: "Instagram",
    href: "#",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  },
  {
    name: "X (Twitter)",
    href: "#",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    name: "LinkedIn",
    href: "#",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 .001-4.123 2.062 2.062 0 0 1-.001 4.123zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
];

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { t } = useLanguage();

  return (
    <footer id="contacto" className="relative z-10 bg-darkText text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Marca */}
          <div>
            {isHome ? (
              <a href="#inicio" className="flex items-center gap-2.5">
                <Image
                  src="/images/isotipo-buho.png"
                  alt="Isotipo de Genial Smile Care"
                  width={496}
                  height={700}
                  className="h-12 w-auto drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]"
                />
                <span className="text-lg font-bold">Genial Smile Care</span>
              </a>
            ) : (
              <Link href="/#inicio" className="flex items-center gap-2.5">
                <Image
                  src="/images/isotipo-buho.png"
                  alt="Isotipo de Genial Smile Care"
                  width={496}
                  height={700}
                  className="h-12 w-auto drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]"
                />
                <span className="text-lg font-bold">Genial Smile Care</span>
              </Link>
            )}
            <p className="mt-4 max-w-sm text-sm text-white/70">
              {t.footer.tagline}
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-primary hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/90">
              {t.footer.servicesHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {t.footer.services.map((link) => (
                <li key={link.href}>
                  {isHome ? (
                    <a
                      href={link.href.slice(1)}
                      className="transition-colors hover:text-accent"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/90">
              {t.footer.contactHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {contactInfo.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0 text-accent" />
                  {href ? (
                    <a
                      href={href}
                      className="transition-colors hover:text-accent"
                    >
                      {label}
                    </a>
                  ) : (
                    <span>{label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Genial Smile Care · {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href="/politica-de-privacidad"
              className="transition-colors hover:text-accent"
            >
              {t.footer.privacy}
            </Link>
            <span className="text-white/25">·</span>
            <p>
              {t.footer.developedBy}{" "}
              <a
                href="https://jercoltechweb.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white/80 underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                Jercol Technologies
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
