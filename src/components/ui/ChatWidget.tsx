"use client";

import { useEffect, useState } from "react";
import { X, ChevronRight } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/WhatsAppButton";

const quickTopics = [
  {
    label: "Cursos de certificación ($19.900)",
    message:
      "Hola Genial Smile Care, me interesan los cursos de certificación laboral ($19.900 COP) en la plataforma 24/7. ¿Me compartes información?",
  },
  {
    label: "Auditoría interna / Lista de chequeo",
    message:
      "Hola Genial Smile Care, me interesa información sobre auditoría interna y listas de chequeo para mi consultorio.",
  },
  {
    label: "Consultas online (ES / EN)",
    message:
      "Hola Genial Smile Care, me interesa una consulta odontológica online (Español / English). ¿Me compartes disponibilidad?",
  },
  {
    label: "Otra consulta general",
    message:
      "Hola Genial Smile Care, vengo desde la página web y me gustaría recibir más información.",
  },
] as const;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Panel desplegable de temas rápidos */}
      {open && (
        <div
          role="dialog"
          aria-label="Chat rápido por WhatsApp"
          className="w-80 max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-darkText/20"
        >
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <WhatsAppIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold leading-tight">
                  Genial Smile Care
                </p>
                <p className="text-[11px] text-white/85">
                  Elige un tema para escribirnos
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-lg p-1 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2 p-3">
            {quickTopics.map((topic) => (
              <a
                key={topic.label}
                href={getWhatsAppUrl(topic.message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between gap-2 rounded-xl border border-gray-100 bg-surface px-3.5 py-2.5 text-xs font-semibold text-darkText transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
              >
                <span>{topic.label}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Botón flotante */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Cerrar opciones de chat" : "Abrir chat de WhatsApp"}
        className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3.5 text-sm font-semibold text-white shadow-xl shadow-primary/35 transition-all hover:-translate-y-0.5 hover:bg-[#3c918e]"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <>
            <WhatsAppIcon className="h-5 w-5" />
            <span className="hidden sm:inline">Escríbenos</span>
          </>
        )}
      </button>
    </div>
  );
}
