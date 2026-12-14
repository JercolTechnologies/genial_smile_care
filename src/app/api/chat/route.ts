import { NextResponse } from "next/server";

export const MAX_CHAT_USER_MESSAGES = 6;

interface IChatMessage {
  role: "user" | "assistant";
  text: string;
}

interface IStructuredChatResponse {
  reply: string;
  whatsappTopic: string | null;
  showWhatsAppCta: boolean;
  showCoursesMenu: boolean;
  suggestedActions: string[];
}

const SYSTEM_INSTRUCTION = `Eres Smile Chat, el asistente virtual oficial de Genial Smile Care (Córdoba, Colombia).
Tu objetivo es responder de forma clara, amable, profesional y concisa (máximo 3 frases cortas por respuesta) únicamente sobre los servicios y operativa real de Genial Smile Care:

1. Cursos de Certificación para Vinculación Laboral ($19.900 COP cada uno, Plataforma virtual 24/7):
   - Atención Integral a Víctimas de Violencia Sexual (40h, obligatorio en consulta externa/odontología según Res. 3100/2019).
   - Atención a Víctimas de Agentes Químicos (40h).
   - Soporte Vital Básico - BLS (40h).
   - Manejo del Duelo en Servicios de Salud (20h).
   - Humanización en los Servicios de Salud (20h).
   - Capacitación en Organización de Instrumentales Odontológicos ($19.900 COP, incluye video y guía didáctica).

2. Normativa Colombiana, Listas de Chequeo y Auditoría Interna:
   - Marco nacional: Res. 3100 de 2019 (modificada por Res. 544/2023 - habilitación REPS), Res. 591 de 2024 (nuevo manual PGIRASA), Res. 214 de 2022 (laboratorios dentales / INVIMA) y Res. 482 de 2018 (Rayos X odontológicos).
   - Listas de chequeo disponibles en la web para: Departamentales (Córdoba, Antioquia, Cundinamarca, Atlántico, Bolívar) y Municipales/Distritales (Montería, Medellín, Bogotá D.C., Barranquilla, Cartagena).
   - Servicios B2B: Auditoría Interna Normativa (administrativa y operativa, simulacro de visita de Secretaría de Salud) y Organización y Capacitación para Auxiliares en Salud Oral.

3. Tratamientos Odontológicos de Promoción y Prevención:
   - Programas para Niños, Jóvenes, Adultos, Adultos Mayores y Jornadas Comunitarias.

4. Insumos de Higiene Oral:
   - Fichas de uso didáctico/educativo (no es tienda online de venta directa).

5. Consultas Odontológicas y Asesorías Online:
   - Disponibles en Español e Inglés (ES / EN) con atención internacional.

REGLAS ESTRICTAS:
- Responde siempre en el idioma indicado (Español si lang="ES", English si lang="EN").
- JAMÁS escribas el número de teléfono ni "+57 311 340 3728" en el texto de "reply". Cuando invites al usuario a escribir por WhatsApp, activa "showWhatsAppCta": true y di simplemente "toca el botón de WhatsApp aquí abajo".
- Nunca des diagnósticos médicos personales ni prescribas medicamentos.
- No inventes servicios ni temas fuera de la lista (si preguntan algo fuera de tema, responde amablemente que solo atiendes dudas sobre los servicios de Genial Smile Care y deja "whatsappTopic": null).

Formato de salida OBLIGATORIO (JSON válido):
{
  "reply": "Tu respuesta corta y clara SIN números de teléfono.",
  "whatsappTopic": "Resumen limpio (máx 10 palabras) del servicio REAL de Genial Smile Care que interesó al usuario, o null si no habló de ningún servicio real.",
  "showWhatsAppCta": true o false (true cuando invites a agendar, inscribirse o cotizar),
  "showCoursesMenu": true o false (true SOLO cuando el usuario pregunta por el listado o catálogo de cursos 24/7 para mostrar botones interactivos de cada curso),
  "suggestedActions": ["hasta 2 preguntas cortas de seguimiento relevantes para mantener la conversación en el chat, o []"]
}`;

function sanitizeReply(text: string): string {
  return text
    .replace(/\+?57[\s-]*311[\s-]*340[\s-]*3728/g, "nuestro botón de WhatsApp")
    .trim();
}

function parseStructuredResponse(
  rawText: string,
  fallbackTopic: string | null = null
): IStructuredChatResponse {
  try {
    const cleaned = rawText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/i, "")
      .trim();
    const parsed = JSON.parse(cleaned) as Partial<IStructuredChatResponse>;
    return {
      reply: sanitizeReply(
        typeof parsed.reply === "string" && parsed.reply.trim()
          ? parsed.reply
          : rawText
      ),
      whatsappTopic:
        typeof parsed.whatsappTopic === "string" &&
        parsed.whatsappTopic.trim().length > 2
          ? parsed.whatsappTopic.trim().slice(0, 110)
          : fallbackTopic,
      showWhatsAppCta: Boolean(parsed.showWhatsAppCta),
      showCoursesMenu: Boolean(parsed.showCoursesMenu),
      suggestedActions: Array.isArray(parsed.suggestedActions)
        ? parsed.suggestedActions
            .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
            .slice(0, 2)
        : [],
    };
  } catch {
    return {
      reply: sanitizeReply(rawText),
      whatsappTopic: fallbackTopic,
      showWhatsAppCta: true,
      showCoursesMenu: false,
      suggestedActions: [],
    };
  }
}

async function callGemini(
  messages: IChatMessage[],
  lang: "ES" | "EN"
): Promise<IStructuredChatResponse | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: `${SYSTEM_INSTRUCTION}\n\nIdioma obligatorio para todos los campos: ${lang === "EN" ? "English" : "Español"}.`,
              },
            ],
          },
          contents: messages.slice(-12).map((msg) => ({
            role: msg.role === "assistant" ? "model" : "user",
            parts: [{ text: String(msg.text ?? "").slice(0, 600) }],
          })),
          generationConfig: {
            temperature: 0.25,
            maxOutputTokens: 420,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    if (!res.ok) return null;
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!raw) return null;
    return parseStructuredResponse(raw);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function callDeepSeek(
  messages: IChatMessage[],
  lang: "ES" | "EN"
): Promise<IStructuredChatResponse | null> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: "deepseek-chat",
        temperature: 0.25,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: `${SYSTEM_INSTRUCTION}\n\nIdioma obligatorio para todos los campos: ${lang === "EN" ? "English" : "Español"}.`,
          },
          ...messages.slice(-12).map((m) => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: String(m.text ?? "").slice(0, 600),
          })),
        ],
      }),
    });

    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const raw = data.choices?.[0]?.message?.content?.trim();
    if (!raw) return null;
    return parseStructuredResponse(raw);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function buildLocalFallback(
  lastUserText: string,
  lang: "ES" | "EN"
): IStructuredChatResponse {
  const q = lastUserText.toLowerCase();
  const isEn = lang === "EN";

  if (/curso|certific|19\.?900|24\/7|bls|duelo|violencia|humaniz|quimic|course/.test(q)) {
    return {
      reply: isEn
        ? "We offer 24/7 certified healthcare courses for $19,900 COP each. Tap any course below to see its summary, or message us directly on WhatsApp."
        : "Ofrecemos cursos virtuales 24/7 de certificación laboral por $19.900 COP cada uno. Toca el curso que te interese abajo para ver su resumen o escríbenos por WhatsApp.",
      whatsappTopic: isEn
        ? "24/7 certification courses ($19,900 COP)"
        : "cursos de certificación laboral 24/7 ($19.900 COP)",
      showWhatsAppCta: true,
      showCoursesMenu: true,
      suggestedActions: [],
    };
  }

  if (/auditor|inspecc|3100|544|591|pgirasa|chequeo|secretar|auxiliar|clinic|audit/.test(q)) {
    return {
      reply: isEn
        ? "Our internal audit prepares dental offices and clinics administratively and operationally for Health Department visits (Res. 3100/2019, Res. 544/2023, and PGIRASA Res. 591/2024). Tap below to coordinate with our team."
        : "Nuestra auditoría interna revisa administrativa y operativamente tu consultorio (Res. 3100/2019, Res. 544/2023 y PGIRASA Res. 591/2024) para superar visitas de Secretaría de Salud sin sanciones. Toca el botón de WhatsApp abajo para orientarte.",
      whatsappTopic: isEn
        ? "clinic internal regulatory audit"
        : "auditoría interna normativa para consultorio",
      showWhatsAppCta: true,
      showCoursesMenu: false,
      suggestedActions: isEn
        ? ["Training for dental assistants", "Checklists by department"]
        : ["Capacitación para auxiliares", "¿Qué departamentos tienen lista?"],
    };
  }

  if (/online|consulta|ingles|english|exterior|pais|cita|book/.test(q)) {
    return {
      reply: isEn
        ? "We offer online dental guidance and consultations in Spanish and English for patients worldwide. Tap the WhatsApp button below to check availability."
        : "Ofrecemos consultas odontológicas y asesorías online en Español e Inglés con atención internacional. Toca el botón de WhatsApp aquí abajo para coordinar disponibilidad.",
      whatsappTopic: isEn
        ? "bilingual online dental consultation"
        : "consulta odontológica online bilingüe",
      showWhatsAppCta: true,
      showCoursesMenu: false,
      suggestedActions: [],
    };
  }

  if (/instrumental|bandeja|video|pulido|esteriliz/.test(q)) {
    return {
      reply: isEn
        ? "Our Dental Instrument Organization training ($19,900 COP) includes video and step-by-step tray organization guides. Tap below for details."
        : "Nuestra capacitación en Organización de Instrumentales Odontológicos ($19.900 COP) incluye video y guía visual paso a paso. Toca el botón de WhatsApp abajo para más información.",
      whatsappTopic: isEn
        ? "dental instrument organization training"
        : "capacitación en organización de instrumentales odontológicos",
      showWhatsAppCta: true,
      showCoursesMenu: false,
      suggestedActions: [],
    };
  }

  return {
    reply: isEn
      ? "At Genial Smile Care we help with 24/7 healthcare courses ($19,900 COP), clinic regulatory audits, dental instrument training, and bilingual online consultations. Tap WhatsApp below for direct assistance."
      : "En Genial Smile Care te ayudamos con cursos 24/7 ($19.900 COP), auditoría normativa para consultorios, organización de instrumentales y consultas online. Toca el botón de WhatsApp aquí abajo para atención directa.",
    whatsappTopic: null,
    showWhatsAppCta: true,
    showCoursesMenu: false,
    suggestedActions: isEn
      ? ["What 24/7 courses do you offer?", "How does the clinic audit work?"]
      : ["¿Qué cursos 24/7 tienen y cuánto valen?", "¿Cómo funciona la auditoría para consultorios?"],
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      messages?: IChatMessage[];
      lang?: "ES" | "EN";
    };

    const messages = Array.isArray(body.messages) ? body.messages : [];
    const lang = body.lang === "EN" ? "EN" : "ES";

    const userMessages = messages.filter((m) => m.role === "user");
    const userCount = userMessages.length;

    if (userCount === 0) {
      return NextResponse.json(
        { error: "Escribe un mensaje para comenzar." },
        { status: 400 }
      );
    }

    if (userCount > MAX_CHAT_USER_MESSAGES) {
      return NextResponse.json(
        {
          limitReached: true,
          reply:
            lang === "EN"
              ? "You have reached the Smile Chat message limit. Please continue with our team on WhatsApp for personalized attention."
              : "Has alcanzado el límite de mensajes de Smile Chat. Continúa con nuestro equipo por WhatsApp para atención personalizada.",
          whatsappTopic: null,
          showWhatsAppCta: true,
          showCoursesMenu: false,
          suggestedActions: [],
        },
        { status: 200 }
      );
    }

    const lastUserText = userMessages[userMessages.length - 1]?.text ?? "";

    // Cadena de failover: 1. Gemini -> 2. DeepSeek -> 3. Fallback local garantizado
    const result =
      (await callGemini(messages, lang)) ??
      (await callDeepSeek(messages, lang)) ??
      buildLocalFallback(lastUserText, lang);

    return NextResponse.json({
      ...result,
      remaining: Math.max(0, MAX_CHAT_USER_MESSAGES - userCount),
      limitReached: userCount >= MAX_CHAT_USER_MESSAGES,
    });
  } catch {
    const fallback = buildLocalFallback("", "ES");
    return NextResponse.json(fallback, { status: 200 });
  }
}
