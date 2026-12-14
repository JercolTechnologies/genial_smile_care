import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type TranslatableValue = string | string[] | null | undefined;
type TranslatablePayload = Record<string, TranslatableValue>;

export async function POST(request: Request) {
  try {
    // Solo usuarios autenticados del panel /admin pueden usar el traductor
    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Supabase no configurado" },
        { status: 500 }
      );
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY no configurada en el servidor" },
        { status: 503 }
      );
    }

    const body = (await request.json()) as { fields?: TranslatablePayload };
    const fields = body.fields;

    if (!fields || typeof fields !== "object") {
      return NextResponse.json(
        { error: "Formato inválido: se espera { fields: { ... } }" },
        { status: 400 }
      );
    }

    const prompt = `Translate all string values and string-array elements in the following JSON object from Spanish to natural, clear, professional clinical/dental English.
Keep the EXACT same JSON keys and value types (strings stay strings, arrays of strings stay arrays of strings with the same length, null stays null).
Do not translate proper city/department names (like Córdoba, Montería) or Colombian regulatory acronyms (REPS, ReTHUS, INVIMA, PGIRASA, COP).
Return ONLY valid JSON.

Input JSON:
${JSON.stringify(fields)}`;

    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.1,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      return NextResponse.json(
        { error: "Error en el servicio de traducción Gemini" },
        { status: 502 }
      );
    }

    const geminiData = (await geminiRes.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const rawText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return NextResponse.json(
        { error: "Respuesta vacía del traductor" },
        { status: 502 }
      );
    }

    const translated = JSON.parse(rawText) as TranslatablePayload;
    return NextResponse.json({ translated });
  } catch {
    return NextResponse.json(
      { error: "No se pudo completar la traducción automática" },
      { status: 500 }
    );
  }
}
