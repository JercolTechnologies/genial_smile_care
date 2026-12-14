"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { X, Send, Loader2, Sparkles, GraduationCap } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/utils";
import WhatsAppButton, { WhatsAppIcon } from "@/components/ui/WhatsAppButton";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface IChatMessage {
  role: "user" | "assistant";
  text: string;
  showWhatsAppCta?: boolean;
  whatsAppCustomMessage?: string;
  showCoursesMenu?: boolean;
  suggestedActions?: string[];
  /** Mensajes informativos locales (ej. resumen de curso) no descuentan del límite de 6 */
  localOnly?: boolean;
}

interface IStoredChatState {
  messages: IChatMessage[];
  topic: string | null;
  expiresAt: number;
}

const MAX_USER_MESSAGES = 6;
const TTL_MS = 12 * 60 * 60 * 1000; // 12 horas en localStorage
const STORAGE_KEY = "gsc_smile_chat_v2";

const COURSE_CATALOG = [
  {
    id: "violencia-sexual",
    labelEs: "Violencia Sexual (40h)",
    labelEn: "Sexual Violence Care (40h)",
    summaryEs:
      "Atención Integral a Víctimas de Violencia Sexual (40h · $19.900 COP · Plataforma 24/7). Formación continua obligatoria en consulta externa y odontología (Res. 3100 de 2019). Incluye ruta integral, enfoque diferencial, notificación obligatoria y certificado descargable.",
    summaryEn:
      "Comprehensive Care for Victims of Sexual Violence (40h · $19,900 COP · 24/7 Platform). Mandatory continuing education for outpatient and dental staff (Res. 3100/2019), with downloadable certificate.",
  },
  {
    id: "agentes-quimicos",
    labelEs: "Agentes Químicos (40h)",
    labelEn: "Chemical Agents (40h)",
    summaryEs:
      "Atención a Víctimas de Agentes Químicos (40h · $19.900 COP · Plataforma 24/7). Cubre primera respuesta, lavado y descontaminación inmediata, estabilización, ruta intersectorial y certificación para hoja de vida.",
    summaryEn:
      "Care for Victims of Chemical Agents (40h · $19,900 COP · 24/7 Platform). Covers first response, immediate decontamination, stabilization, referral pathways, and employment certificate.",
  },
  {
    id: "bls",
    labelEs: "Soporte Vital Básico - BLS (40h)",
    labelEn: "Basic Life Support - BLS (40h)",
    summaryEs:
      "Soporte Vital Básico - BLS (40h · $19.900 COP · Plataforma 24/7). Entrenamiento en RCP de alta calidad, uso seguro del DEA, obstrucción de vía aérea y manejo de emergencias médicas en consultorio.",
    summaryEn:
      "Basic Life Support - BLS (40h · $19,900 COP · 24/7 Platform). High-quality CPR, safe AED operation, airway obstruction, and in-office medical emergencies.",
  },
  {
    id: "duelo",
    labelEs: "Manejo del Duelo (20h)",
    labelEn: "Grief Management (20h)",
    summaryEs:
      "Manejo del Duelo en Servicios de Salud (20h · $19.900 COP · Plataforma 24/7). Herramientas de acompañamiento empático, comunicación de noticias difíciles, contención emocional y cuidado del personal.",
    summaryEn:
      "Grief Management in Healthcare (20h · $19,900 COP · 24/7 Platform). Empathetic support, delivering difficult news, emotional containment, and staff self-care.",
  },
  {
    id: "humanizacion",
    labelEs: "Humanización (20h)",
    labelEn: "Humanization in Health (20h)",
    summaryEs:
      "Humanización en los Servicios de Salud (20h · $19.900 COP · Plataforma 24/7). Fortalecimiento del trato digno, derechos del paciente, comunicación efectiva y cultura de seguridad clínica.",
    summaryEn:
      "Humanization in Healthcare Services (20h · $19,900 COP · 24/7 Platform). Dignified treatment, patient rights, effective communication, and safety culture.",
  },
  {
    id: "instrumentales",
    labelEs: "Organización de Instrumentales (16h)",
    labelEn: "Dental Instruments Org. (16h)",
    summaryEs:
      "Organización de Instrumentales Odontológicos (16h · $19.900 COP · Plataforma 24/7 con video). Clasificación por especialidad, armado de bandejas clínicas, secuencia de lavado, empaque y control de esterilización.",
    summaryEn:
      "Dental Instrument Organization (16h · $19,900 COP · 24/7 Platform with video). Specialty classification, clinical tray setup, washing, packaging, and sterilization control.",
  },
] as const;

export default function ChatWidget() {
  const { lang } = useLanguage();
  const isEn = lang === "EN";

  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [curatedTopic, setCuratedTopic] = useState<string | null>(null);
  const [expiresAt, setExpiresAt] = useState<number>(0);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Hidratar desde localStorage respetando ventana de 12 horas
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as IStoredChatState;
        if (parsed.expiresAt && parsed.expiresAt > Date.now()) {
          if (Array.isArray(parsed.messages)) setMessages(parsed.messages);
          if (typeof parsed.topic === "string") setCuratedTopic(parsed.topic);
          setExpiresAt(parsed.expiresAt);
        } else {
          window.localStorage.removeItem(STORAGE_KEY);
        }
      }
    } catch {
      // Ignorar si localStorage no está disponible
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persistir solo después de hidratar para nunca sobrescribir al recargar
  useEffect(() => {
    if (!hydrated) return;
    try {
      if (messages.length > 0) {
        const nextExpiry = expiresAt > Date.now() ? expiresAt : Date.now() + TTL_MS;
        if (nextExpiry !== expiresAt) setExpiresAt(nextExpiry);
        const payload: IStoredChatState = {
          messages,
          topic: curatedTopic,
          expiresAt: nextExpiry,
        };
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      }
    } catch {
      // Ignorar
    }
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [hydrated, messages, curatedTopic, expiresAt, loading, open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const userMessagesCount = messages.filter(
    (m) => m.role === "user" && !m.localOnly
  ).length;
  const remaining = Math.max(0, MAX_USER_MESSAGES - userMessagesCount);
  const limitReached = userMessagesCount >= MAX_USER_MESSAGES;

  const quickPrompts = isEn
    ? [
        "What 24/7 courses do you offer?",
        "How does the clinic internal audit work?",
        "How do I book an online consultation?",
      ]
    : [
        "¿Qué cursos 24/7 tienen y cuánto valen?",
        "¿Cómo funciona la auditoría para consultorios?",
        "¿Cómo agendo una consulta online?",
      ];

  function handleCourseSelect(courseId: string) {
    const course = COURSE_CATALOG.find((c) => c.id === courseId);
    if (!course) return;

    const label = isEn ? course.labelEn : course.labelEs;
    const summary = isEn ? course.summaryEn : course.summaryEs;
    const whatsAppCustomMessage = isEn
      ? `Hello Genial Smile Care, I reviewed the "${course.labelEn}" course ($19,900 COP) in Smile Chat and would like enrollment details.`
      : `Hola Genial Smile Care, revisé el curso "${course.labelEs}" ($19.900 COP) en Smile Chat y me gustaría recibir información para inscribirme.`;

    setCuratedTopic(isEn ? `${course.labelEn} course` : `curso de ${course.labelEs}`);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: label, localOnly: true },
      {
        role: "assistant",
        text: summary,
        showWhatsAppCta: true,
        whatsAppCustomMessage,
        localOnly: true,
      },
    ]);
  }

  async function sendMessage(textToSend: string) {
    const clean = textToSend.trim();
    if (!clean || loading || limitReached) return;

    const nextMessages: IChatMessage[] = [
      ...messages,
      { role: "user", text: clean },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const apiMessages = nextMessages
        .filter((m) => !m.localOnly)
        .map(({ role, text }) => ({ role, text }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages, lang }),
      });

      const data = (await res.json()) as {
        reply?: string;
        whatsappTopic?: string | null;
        showWhatsAppCta?: boolean;
        showCoursesMenu?: boolean;
        suggestedActions?: string[];
      };

      if (data.whatsappTopic) {
        setCuratedTopic(data.whatsappTopic);
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            data.reply ??
            (isEn
              ? "Please tap the WhatsApp button below so our team can assist you directly."
              : "Toca el botón de WhatsApp aquí abajo para que nuestro equipo te atienda de inmediato."),
          showWhatsAppCta: Boolean(data.showWhatsAppCta),
          showCoursesMenu: Boolean(data.showCoursesMenu),
          suggestedActions: Array.isArray(data.suggestedActions)
            ? data.suggestedActions
            : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: isEn
            ? "We had a temporary connection hiccup. Tap WhatsApp below for immediate attention."
            : "Tuvimos una breve interrupción de conexión. Toca el botón de WhatsApp aquí abajo para atención inmediata.",
          showWhatsAppCta: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void sendMessage(input);
  }

  const escalationMessage = isEn
    ? curatedTopic
      ? `Hello Genial Smile Care, I was chatting with Smile Chat about ${curatedTopic} and would like to continue with an advisor.`
      : "Hello Genial Smile Care, I was chatting with Smile Chat on your website and would like to continue with an advisor."
    : curatedTopic
      ? `Hola Genial Smile Care, estuve conversando con Smile Chat sobre ${curatedTopic} y me gustaría continuar la atención con un asesor.`
      : "Hola Genial Smile Care, estuve conversando con Smile Chat en la página web y me gustaría continuar la atención con un asesor.";

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label={isEn ? "Smile Chat" : "Smile Chat"}
          className="flex h-[510px] max-h-[calc(100vh-6rem)] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-darkText/20"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-darkText/30 p-1.5 ring-1 ring-white/25">
                <Image
                  src="/images/isotipo-buho.png"
                  alt="Isotipo Genial Smile Care"
                  width={496}
                  height={700}
                  className="h-6 w-auto"
                />
              </span>
              <div>
                <p className="text-xs font-bold leading-tight sm:text-sm">
                  {isEn
                    ? "Talk To Us - Smile Chat"
                    : "Habla Con Nosotros - Smile Chat"}
                </p>
                <p className="text-[11px] text-white/85">
                  {limitReached
                    ? isEn
                      ? "Continue on WhatsApp"
                      : "Continúa en WhatsApp"
                    : isEn
                      ? `${remaining} of ${MAX_USER_MESSAGES} messages left`
                      : `${remaining} de ${MAX_USER_MESSAGES} consultas disponibles`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <a
                href={getWhatsAppUrl(escalationMessage)}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
                aria-label="Ir a WhatsApp"
                className="rounded-lg p-1.5 text-white/90 transition-colors hover:bg-white/15 hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={isEn ? "Close chat" : "Cerrar chat"}
                className="rounded-lg p-1.5 text-white/85 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Mensajes */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto bg-surface/70 p-3.5 text-xs"
          >
            {/* Mensaje de bienvenida */}
            <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-gray-100 bg-white p-3 text-gray-700 shadow-sm">
              {isEn
                ? "Hi! I'm Smile Chat from Genial Smile Care. Ask me about our $19,900 COP 24/7 courses, clinic audits, inspection checklists, or online consultations."
                : "¡Hola! Soy Smile Chat de Genial Smile Care. Pregúntame por los cursos 24/7 ($19.900), auditoría para consultorios, listas de chequeo o consultas online."}
            </div>

            {/* Sugerencias rápidas iniciales */}
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="rounded-full border border-primary/25 bg-white px-3 py-1.5 text-left text-[11px] font-medium text-primary transition hover:bg-primary hover:text-white"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg, idx) => (
              <div
                key={`${msg.role}-${idx}`}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[90%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === "user"
                      ? "rounded-tr-sm bg-primary text-white"
                      : "rounded-tl-sm border border-gray-100 bg-white text-darkText shadow-sm"
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Botones interactivos de cursos (sin gastar del límite de 6) */}
                  {msg.role === "assistant" && msg.showCoursesMenu && (
                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-gray-100 pt-2.5">
                      {COURSE_CATALOG.map((course) => (
                        <button
                          key={course.id}
                          type="button"
                          onClick={() => handleCourseSelect(course.id)}
                          className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-surface px-2.5 py-1 text-[11px] font-semibold text-primary transition hover:bg-primary hover:text-white"
                        >
                          <GraduationCap className="h-3 w-3 shrink-0" />
                          {isEn ? course.labelEn : course.labelEs}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Acciones sugeridas de seguimiento dentro del chat */}
                  {msg.role === "assistant" &&
                    msg.suggestedActions &&
                    msg.suggestedActions.length > 0 &&
                    !limitReached && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {msg.suggestedActions.map((action) => (
                          <button
                            key={action}
                            type="button"
                            onClick={() => void sendMessage(action)}
                            className="rounded-full border border-gray-200 bg-surface px-2.5 py-1 text-[11px] font-medium text-darkText transition hover:border-primary hover:text-primary"
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    )}

                  {/* Botón directo de WhatsApp dentro de la burbuja (en vez de número crudo) */}
                  {msg.role === "assistant" && msg.showWhatsAppCta && (
                    <div className="mt-3">
                      <WhatsAppButton
                        message={msg.whatsAppCustomMessage ?? escalationMessage}
                        size="sm"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-[11px] text-gray-500">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                {isEn ? "Typing..." : "Escribiendo..."}
              </div>
            )}
          </div>

          {/* Footer del chat */}
          <div className="border-t border-gray-100 bg-white px-3 pb-2.5 pt-3">
            {limitReached ? (
              <div className="space-y-2.5 text-center">
                <p className="text-[11px] font-medium text-gray-600">
                  {isEn
                    ? "You've reached the 6-message limit with Smile Chat. Continue with our team on WhatsApp:"
                    : "Alcanzaste las 6 consultas con Smile Chat. Continúa tu atención personalizada por WhatsApp:"}
                </p>
                <WhatsAppButton
                  message={escalationMessage}
                  size="sm"
                  fullWidth
                />
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                  maxLength={500}
                  placeholder={
                    isEn ? "Type your question..." : "Escribe tu pregunta..."
                  }
                  className="flex-1 rounded-full border border-gray-200 bg-surface px-3.5 py-2 text-xs text-darkText outline-none transition focus:border-primary focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label={isEn ? "Send message" : "Enviar mensaje"}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white transition hover:bg-[#3c918e] disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
            <p className="mt-2 flex items-center justify-center gap-1 text-[10px] font-medium text-gray-400">
              <Sparkles className="h-3 w-3 text-primary/70" />
              Powered by Gemini
            </p>
          </div>
        </div>
      )}

      {/* Botón flotante */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={
          open
            ? isEn
              ? "Close Smile Chat"
              : "Cerrar Smile Chat"
            : isEn
              ? "Open Smile Chat"
              : "Abrir Smile Chat"
        }
        className="group inline-flex items-center gap-2.5 rounded-full bg-primary py-2.5 pl-3 pr-3 text-left text-white shadow-xl shadow-primary/35 ring-2 ring-accent/40 transition-all hover:-translate-y-0.5 hover:bg-[#3c918e] hover:ring-accent/70 sm:pr-4"
      >
        {open ? (
          <X className="mx-1 h-5 w-5" />
        ) : (
          <>
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-darkText/25 p-1.5">
              <Image
                src="/images/isotipo-buho.png"
                alt=""
                width={496}
                height={700}
                className="h-6 w-auto drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-primary"
              />
            </span>
            <span className="hidden flex-col sm:flex">
              <span className="text-xs font-bold leading-tight">
                Smile Chat
              </span>
              <span className="text-[10px] font-medium leading-tight text-white/90">
                {isEn ? "Questions? Ask us" : "¿Dudas? Pregúntanos"}
              </span>
            </span>
          </>
        )}
      </button>
    </div>
  );
}
