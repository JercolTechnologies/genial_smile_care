"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const PRIVACY_SEEN_KEY = "gsc_privacy_notice_seen_v1";

export default function PrivacyNoticeModal() {
  const { lang } = useLanguage();
  const isEn = lang === "EN";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const alreadySeen = window.localStorage.getItem(PRIVACY_SEEN_KEY);
      if (!alreadySeen) {
        setVisible(true);
      }
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") dismiss();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [visible]);

  const dismiss = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(PRIVACY_SEEN_KEY, "1");
    } catch {
      // Ignorar
    }
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={dismiss}
      className="fixed inset-0 z-50 flex items-center justify-center bg-darkText/45 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl border border-primary/20 bg-white p-6 shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label={isEn ? "Close notice" : "Cerrar aviso"}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-surface hover:text-darkText"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <ShieldCheck className="h-6 w-6" />
          </span>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
              {isEn ? "Law 1581 of 2012 · Colombia" : "Ley 1581 de 2012 · Colombia"}
            </span>
            <h2
              id="privacy-modal-title"
              className="text-lg font-extrabold text-darkText"
            >
              {isEn ? "Privacy & Data Notice" : "Aviso de Privacidad"}
            </h2>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-gray-600">
          {isEn
            ? "At Genial Smile Care we protect your personal data in compliance with Colombian Law 1581 of 2012 (Habeas Data). Any information shared via courses, consultations, or WhatsApp is used exclusively to provide our services."
            : "En Genial Smile Care protegemos tus datos personales conforme a la Ley 1581 de 2012 (Habeas Data). La información suministrada para cursos, asesorías, consultas o WhatsApp se utiliza exclusivamente para prestar nuestros servicios."}
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-end">
          <Link
            href="/politica-de-privacidad"
            onClick={dismiss}
            className="inline-flex items-center justify-center rounded-full border border-gray-200 px-4 py-2 text-xs font-semibold text-darkText transition-colors hover:border-primary hover:text-primary"
          >
            {isEn ? "Read full policy" : "Ver política completa"}
          </Link>
          <button
            type="button"
            onClick={dismiss}
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white shadow-sm shadow-primary/25 transition-colors hover:bg-[#3c918e]"
          >
            {isEn ? "Got it" : "Entendido"}
          </button>
        </div>
      </div>
    </div>
  );
}
