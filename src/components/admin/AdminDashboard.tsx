"use client";

import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Edit3,
  Upload,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  GraduationCap,
  Wrench,
  ClipboardList,
  Loader2,
  X,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/utils";
import { IMAGE_PRESETS, resizeImageToStandard } from "@/lib/imageResize";

type TabId = "insumos" | "cursos" | "instrumentales" | "checklist";

interface IInsumoRow {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  usage: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
}

interface ICursoRow {
  id: string;
  slug: string;
  title: string;
  category: "Vinculación Laboral" | "Capacitación Clínica";
  description: string;
  price: number;
  duration_hours: number;
  resolution_ref: string | null;
  topics: string[];
  video_url: string | null;
  sort_order: number;
  is_active: boolean;
}

interface IInstrumentalRow {
  id: string;
  name: string;
  category: string;
  step: number | null;
  function: string;
  organization_tip: string;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
}

interface IChecklistRow {
  id: string;
  level: "Departamental" | "Municipal";
  name: string;
  authority: string;
  status: "Disponible" | "Próximamente";
  items: string[];
  sort_order: number;
  is_active: boolean;
}

const INSTRUMENTAL_CATEGORIES = [
  "Diagnóstico y Examen",
  "Operatoria Dental",
  "Acabado y Pulido",
  "Periodoncia e Higiene",
  "Cirugía Básica",
] as const;

export default function AdminDashboard({ userEmail }: { userEmail: string }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("insumos");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const [insumos, setInsumos] = useState<IInsumoRow[]>([]);
  const [cursos, setCursos] = useState<ICursoRow[]>([]);
  const [instrumentales, setInstrumentales] = useState<IInstrumentalRow[]>([]);
  const [checklists, setChecklists] = useState<IChecklistRow[]>([]);
  const [instFilterCategory, setInstFilterCategory] = useState<string>("ALL");

  // Form states
  const [editingId, setEditingId] = useState<string | null>(null);

  // Insumo form
  const [insName, setInsName] = useState("");
  const [insCategory, setInsCategory] = useState("Cuidado Oral");
  const [insDescription, setInsDescription] = useState("");
  const [insUsage, setInsUsage] = useState("");
  const [insImageUrl, setInsImageUrl] = useState("");
  const [insActive, setInsActive] = useState(true);

  // Curso form
  const [curTitle, setCurTitle] = useState("");
  const [curCategory, setCurCategory] = useState<
    "Vinculación Laboral" | "Capacitación Clínica"
  >("Vinculación Laboral");
  const [curPrice, setCurPrice] = useState(19900);
  const [curHours, setCurHours] = useState(40);
  const [curResolution, setCurResolution] = useState(
    "Resolución 3100 de 2019 · MinSalud"
  );
  const [curDescription, setCurDescription] = useState("");
  const [curTopicsText, setCurTopicsText] = useState("");
  const [curVideoUrl, setCurVideoUrl] = useState("");
  const [curActive, setCurActive] = useState(true);

  // Instrumental form
  const [instName, setInstName] = useState("");
  const [instCategory, setInstCategory] = useState<string>("Acabado y Pulido");
  const [instStep, setInstStep] = useState("");
  const [instFunction, setInstFunction] = useState("");
  const [instTip, setInstTip] = useState("");
  const [instImageUrl, setInstImageUrl] = useState("");
  const [instActive, setInstActive] = useState(true);

  // Checklist form
  const [chkLevel, setChkLevel] = useState<"Departamental" | "Municipal">(
    "Departamental"
  );
  const [chkName, setChkName] = useState("");
  const [chkAuthority, setChkAuthority] = useState("");
  const [chkStatus, setChkStatus] = useState<"Disponible" | "Próximamente">(
    "Disponible"
  );
  const [chkItemsText, setChkItemsText] = useState("");
  const [chkActive, setChkActive] = useState(true);

  const notify = (type: "ok" | "err", text: string) => {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 4500);
  };

  const resetForms = () => {
    setEditingId(null);
    setInsName("");
    setInsCategory("Cuidado Oral");
    setInsDescription("");
    setInsUsage("");
    setInsImageUrl("");
    setInsActive(true);

    setCurTitle("");
    setCurCategory("Vinculación Laboral");
    setCurPrice(19900);
    setCurHours(40);
    setCurResolution("Resolución 3100 de 2019 · MinSalud");
    setCurDescription("");
    setCurTopicsText("");
    setCurVideoUrl("");
    setCurActive(true);

    setInstName("");
    setInstCategory("Acabado y Pulido");
    setInstStep("");
    setInstFunction("");
    setInstTip("");
    setInstImageUrl("");
    setInstActive(true);

    setChkLevel("Departamental");
    setChkName("");
    setChkAuthority("");
    setChkStatus("Disponible");
    setChkItemsText("");
    setChkActive(true);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const [r1, r2, r3, r4] = await Promise.all([
        supabase
          .from("insumos")
          .select("*")
          .order("sort_order", { ascending: true })
          .order("created_at", { ascending: false }),
        supabase
          .from("cursos")
          .select("*")
          .order("sort_order", { ascending: true })
          .order("created_at", { ascending: false }),
        supabase
          .from("instrumentales")
          .select("*")
          .order("category", { ascending: true })
          .order("sort_order", { ascending: true }),
        supabase
          .from("checklist_regions")
          .select("*")
          .order("level", { ascending: true })
          .order("sort_order", { ascending: true }),
      ]);

      if (r1.data) setInsumos(r1.data as IInsumoRow[]);
      if (r2.data) setCursos(r2.data as ICursoRow[]);
      if (r3.data) setInstrumentales(r3.data as IInstrumentalRow[]);
      if (r4.data) setChecklists(r4.data as IChecklistRow[]);
    } catch {
      notify("err", "No se pudieron cargar los datos de Supabase.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  async function handleFileUpload(
    event: ChangeEvent<HTMLInputElement>,
    folder: "insumos" | "cursos" | "instrumentales",
    onUploaded: (publicUrl: string) => void
  ) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const preset = IMAGE_PRESETS[folder];
      const isRasterImage =
        file.type.startsWith("image/") && file.type !== "image/svg+xml";

      const { blob, ext, contentType } = isRasterImage
        ? await resizeImageToStandard(file, preset)
        : {
            blob: file,
            ext: file.name.split(".").pop()?.toLowerCase() ?? "bin",
            contentType: file.type || "application/octet-stream",
          };

      const baseName = slugify(file.name.replace(/\.[^.]+$/, "")) || "archivo";
      const filePath = `${folder}/${Date.now()}-${baseName}.${ext}`;

      const { error } = await supabase.storage
        .from("media")
        .upload(filePath, blob, { upsert: true, contentType });

      if (error) {
        notify("err", `Error al subir archivo: ${error.message}`);
        return;
      }

      const { data } = supabase.storage.from("media").getPublicUrl(filePath);
      onUploaded(data.publicUrl);
      notify(
        "ok",
        isRasterImage
          ? `Imagen optimizada a ${preset.label} y subida correctamente.`
          : "Archivo subido correctamente a Supabase Storage."
      );
    } catch (err) {
      notify(
        "err",
        err instanceof Error
          ? err.message
          : "No se pudo procesar ni subir el archivo."
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function autoTranslate(
    fields: Record<string, string | string[] | null>
  ): Promise<Record<string, string | string[] | null> | null> {
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fields }),
      });
      if (!res.ok) return null;
      const data = (await res.json()) as {
        translated?: Record<string, string | string[] | null>;
      };
      return data.translated ?? null;
    } catch {
      return null;
    }
  }

  async function handleSaveInsumo(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const translated = await autoTranslate({
        name: insName.trim(),
        category: insCategory.trim() || "Cuidado Oral",
        description: insDescription.trim(),
        usage: insUsage.trim() || null,
      });

      const basePayload = {
        name: insName.trim(),
        name_en: (translated?.name as string | null) ?? null,
        category: insCategory.trim() || "Cuidado Oral",
        category_en: (translated?.category as string | null) ?? null,
        description: insDescription.trim(),
        description_en: (translated?.description as string | null) ?? null,
        usage: insUsage.trim() || null,
        usage_en: (translated?.usage as string | null) ?? null,
        image_url: insImageUrl.trim() || null,
        is_active: insActive,
      };

      const { error } = editingId
        ? await supabase
            .from("insumos")
            .update(basePayload)
            .eq("id", editingId)
        : await supabase
            .from("insumos")
            .insert({ ...basePayload, slug: slugify(insName.trim()) });

      if (error) {
        notify("err", `Error guardando insumo: ${error.message}`);
        return;
      }

      notify(
        "ok",
        translated
          ? "Insumo guardado y traducido automáticamente al inglés."
          : "Insumo guardado (traducción automática no disponible)."
      );
      resetForms();
      await loadAll();
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveCurso(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const topics = curTopicsText
        .split("\n")
        .map((t) => t.trim())
        .filter(Boolean);

      const translated = await autoTranslate({
        title: curTitle.trim(),
        description: curDescription.trim(),
        resolution_ref: curResolution.trim() || null,
        topics,
      });

      const basePayload = {
        title: curTitle.trim(),
        title_en: (translated?.title as string | null) ?? null,
        category: curCategory,
        price: Number(curPrice) || 19900,
        duration_hours: Number(curHours) || 20,
        resolution_ref: curResolution.trim() || null,
        resolution_ref_en:
          (translated?.resolution_ref as string | null) ?? null,
        description: curDescription.trim(),
        description_en: (translated?.description as string | null) ?? null,
        topics,
        topics_en: Array.isArray(translated?.topics)
          ? (translated.topics as string[])
          : null,
        video_url: curVideoUrl.trim() || null,
        is_active: curActive,
      };

      const { error } = editingId
        ? await supabase
            .from("cursos")
            .update(basePayload)
            .eq("id", editingId)
        : await supabase
            .from("cursos")
            .insert({ ...basePayload, slug: slugify(curTitle.trim()) });

      if (error) {
        notify("err", `Error guardando curso: ${error.message}`);
        return;
      }

      notify(
        "ok",
        translated
          ? "Curso guardado y traducido automáticamente al inglés."
          : "Curso guardado."
      );
      resetForms();
      await loadAll();
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveInstrumental(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const translated = await autoTranslate({
        name: instName.trim(),
        function: instFunction.trim(),
        organization_tip: instTip.trim(),
      });

      const payload = {
        name: instName.trim(),
        name_en: (translated?.name as string | null) ?? null,
        category: instCategory,
        step: instStep ? Number(instStep) : null,
        function: instFunction.trim(),
        function_en: (translated?.function as string | null) ?? null,
        organization_tip: instTip.trim(),
        organization_tip_en:
          (translated?.organization_tip as string | null) ?? null,
        image_url: instImageUrl.trim() || null,
        is_active: instActive,
      };

      const { error } = editingId
        ? await supabase
            .from("instrumentales")
            .update(payload)
            .eq("id", editingId)
        : await supabase.from("instrumentales").insert(payload);

      if (error) {
        notify("err", `Error guardando instrumental: ${error.message}`);
        return;
      }

      notify(
        "ok",
        translated
          ? "Instrumental guardado y traducido automáticamente al inglés."
          : "Instrumental guardado."
      );
      resetForms();
      await loadAll();
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveChecklist(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const items = chkItemsText
        .split("\n")
        .map((i) => i.trim())
        .filter(Boolean);

      const translated = await autoTranslate({
        authority: chkAuthority.trim(),
        items,
      });

      const payload = {
        level: chkLevel,
        name: chkName.trim(),
        authority: chkAuthority.trim(),
        authority_en: (translated?.authority as string | null) ?? null,
        status: chkStatus,
        items,
        items_en: Array.isArray(translated?.items)
          ? (translated.items as string[])
          : null,
        is_active: chkActive,
      };

      const { error } = editingId
        ? await supabase
            .from("checklist_regions")
            .update(payload)
            .eq("id", editingId)
        : await supabase.from("checklist_regions").insert(payload);

      if (error) {
        notify("err", `Error guardando lista de chequeo: ${error.message}`);
        return;
      }

      notify(
        "ok",
        translated
          ? "Lista de chequeo guardada y traducida automáticamente al inglés."
          : "Lista de chequeo guardada."
      );
      resetForms();
      await loadAll();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(
    table: "insumos" | "cursos" | "instrumentales" | "checklist_regions",
    id: string,
    label: string
  ) {
    if (!window.confirm(`¿Eliminar "${label}" de forma permanente?`)) return;
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) {
      notify("err", `Error al eliminar: ${error.message}`);
      return;
    }
    notify("ok", `"${label}" eliminado.`);
    if (editingId === id) resetForms();
    await loadAll();
  }

  async function handleSignOut() {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  const tabs: { id: TabId; label: string; count: number; icon: typeof BookOpen }[] =
    [
      { id: "insumos", label: "Insumos", count: insumos.length, icon: BookOpen },
      { id: "cursos", label: "Cursos", count: cursos.length, icon: GraduationCap },
      {
        id: "instrumentales",
        label: "Instrumentales",
        count: instrumentales.length,
        icon: Wrench,
      },
      {
        id: "checklist",
        label: "Listas de Chequeo",
        count: checklists.length,
        icon: ClipboardList,
      },
    ];

  return (
    <div className="min-h-screen bg-surface text-darkText">
      {/* Barra superior del admin */}
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-darkText p-1.5">
              <Image
                src="/images/isotipo-buho.png"
                alt="Isotipo Genial Smile Care"
                width={496}
                height={700}
                className="h-7 w-auto"
              />
            </div>
            <div>
              <p className="text-sm font-bold text-darkText">
                Panel Administrador
              </p>
              <p className="text-[11px] text-gray-500">{userEmail}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-darkText transition hover:border-primary hover:text-primary"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Ver sitio
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-full bg-darkText px-4 py-2 text-xs font-semibold text-white transition hover:bg-darkText/90"
            >
              <LogOut className="h-3.5 w-3.5" />
              Salir
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Notificación */}
        {notice && (
          <div
            className={`mb-6 flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium ${
              notice.type === "ok"
                ? "border-primary/30 bg-primary/10 text-primary"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            <span className="flex items-center gap-2">
              {notice.type === "ok" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              {notice.text}
            </span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Cerrar aviso"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Pestañas */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  resetForms();
                }}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/25"
                    : "bg-white text-gray-600 ring-1 ring-gray-200 hover:text-primary"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-surface text-gray-500"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="mt-16 flex items-center justify-center gap-2 text-sm text-gray-500">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            Cargando datos desde Supabase...
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.25fr]">
            {/* Columna izquierda: Formulario */}
            <section className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-darkText">
                  {editingId ? "Editar registro" : "Agregar nuevo"}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForms}
                    className="text-xs font-semibold text-gray-500 hover:text-primary"
                  >
                    Cancelar edición
                  </button>
                )}
              </div>

              {/* FORM INSUMOS */}
              {activeTab === "insumos" && (
                <form onSubmit={handleSaveInsumo} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Nombre del insumo *
                    </label>
                    <input
                      type="text"
                      required
                      value={insName}
                      onChange={(e) => setInsName(e.target.value)}
                      placeholder="Ej. Kit de Higiene Oral Infantil"
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Categoría *
                    </label>
                    <input
                      type="text"
                      required
                      value={insCategory}
                      onChange={(e) => setInsCategory(e.target.value)}
                      placeholder="Niños, Adultos, Cuidado Oral..."
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Descripción didáctica *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={insDescription}
                      onChange={(e) => setInsDescription(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Uso recomendado
                    </label>
                    <input
                      type="text"
                      value={insUsage}
                      onChange={(e) => setInsUsage(e.target.value)}
                      placeholder="Ej. Uso diario después de cada comida"
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Imagen del insumo
                    </label>
                    <p className="mt-0.5 text-[11px] text-gray-500">
                      Se ajusta automáticamente a {IMAGE_PRESETS.insumos.label}.
                    </p>
                    <div className="mt-1.5 flex items-center gap-3">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-primary/50 bg-primary/5 px-4 py-2 text-xs font-semibold text-primary transition hover:bg-primary/10">
                        <Upload className="h-4 w-4" />
                        {uploading ? "Subiendo..." : "Subir foto"}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={uploading}
                          onChange={(e) =>
                            handleFileUpload(e, "insumos", setInsImageUrl)
                          }
                        />
                      </label>
                      {insImageUrl && (
                        <img
                          src={insImageUrl}
                          alt="Vista previa"
                          className="h-12 w-12 rounded-lg border object-cover"
                        />
                      )}
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-xs font-medium text-gray-700">
                    <input
                      type="checkbox"
                      checked={insActive}
                      onChange={(e) => setInsActive(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-primary"
                    />
                    Visible en la página pública
                  </label>

                  <button
                    type="submit"
                    disabled={saving || uploading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#3c918e] disabled:opacity-60"
                  >
                    <Plus className="h-4 w-4" />
                    {saving
                      ? "Guardando..."
                      : editingId
                        ? "Guardar cambios"
                        : "Agregar insumo"}
                  </button>
                </form>
              )}

              {/* FORM CURSOS */}
              {activeTab === "cursos" && (
                <form onSubmit={handleSaveCurso} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Título del curso *
                    </label>
                    <input
                      type="text"
                      required
                      value={curTitle}
                      onChange={(e) => setCurTitle(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700">
                        Categoría
                      </label>
                      <select
                        value={curCategory}
                        onChange={(e) =>
                          setCurCategory(
                            e.target.value as ICursoRow["category"]
                          )
                        }
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                      >
                        <option value="Vinculación Laboral">
                          Vinculación Laboral
                        </option>
                        <option value="Capacitación Clínica">
                          Capacitación Clínica
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700">
                        Valor (COP)
                      </label>
                      <input
                        type="number"
                        value={curPrice}
                        onChange={(e) => setCurPrice(Number(e.target.value))}
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700">
                        Horas
                      </label>
                      <input
                        type="number"
                        value={curHours}
                        onChange={(e) => setCurHours(Number(e.target.value))}
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700">
                        Resolución / respaldo
                      </label>
                      <input
                        type="text"
                        value={curResolution}
                        onChange={(e) => setCurResolution(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Descripción *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={curDescription}
                      onChange={(e) => setCurDescription(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Temas (uno por línea)
                    </label>
                    <textarea
                      rows={3}
                      value={curTopicsText}
                      onChange={(e) => setCurTopicsText(e.target.value)}
                      placeholder={"Tema 1\nTema 2\nTema 3"}
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Video demostrativo (opcional, MP4 / WebM)
                    </label>
                    <div className="mt-1.5 flex items-center gap-3">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-primary/50 bg-primary/5 px-4 py-2 text-xs font-semibold text-primary hover:bg-primary/10">
                        <Upload className="h-4 w-4" />
                        {uploading ? "Subiendo..." : "Subir video"}
                        <input
                          type="file"
                          accept="video/mp4,video/webm"
                          className="hidden"
                          disabled={uploading}
                          onChange={(e) =>
                            handleFileUpload(e, "cursos", setCurVideoUrl)
                          }
                        />
                      </label>
                      {curVideoUrl && (
                        <span className="truncate text-[11px] text-primary">
                          Video cargado ✓
                        </span>
                      )}
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-xs font-medium text-gray-700">
                    <input
                      type="checkbox"
                      checked={curActive}
                      onChange={(e) => setCurActive(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-primary"
                    />
                    Visible en la página pública
                  </label>

                  <button
                    type="submit"
                    disabled={saving || uploading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#3c918e] disabled:opacity-60"
                  >
                    <Plus className="h-4 w-4" />
                    {saving
                      ? "Guardando..."
                      : editingId
                        ? "Guardar cambios"
                        : "Agregar curso"}
                  </button>
                </form>
              )}

              {/* FORM INSTRUMENTALES */}
              {activeTab === "instrumentales" && (
                <form
                  onSubmit={handleSaveInstrumental}
                  className="mt-5 space-y-4"
                >
                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Nombre del instrumental *
                    </label>
                    <input
                      type="text"
                      required
                      value={instName}
                      onChange={(e) => setInstName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700">
                        Categoría
                      </label>
                      <select
                        value={instCategory}
                        onChange={(e) => setInstCategory(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                      >
                        {INSTRUMENTAL_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700">
                        Paso (opcional)
                      </label>
                      <input
                        type="number"
                        value={instStep}
                        onChange={(e) => setInstStep(e.target.value)}
                        placeholder="1, 2, 3..."
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Función clínica *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={instFunction}
                      onChange={(e) => setInstFunction(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Consejo de organización *
                    </label>
                    <input
                      type="text"
                      required
                      value={instTip}
                      onChange={(e) => setInstTip(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Foto del instrumental (opcional)
                    </label>
                    <p className="mt-0.5 text-[11px] text-gray-500">
                      Se ajusta automáticamente a{" "}
                      {IMAGE_PRESETS.instrumentales.label}.
                    </p>
                    <div className="mt-1.5 flex items-center gap-3">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-primary/50 bg-primary/5 px-4 py-2 text-xs font-semibold text-primary hover:bg-primary/10">
                        <Upload className="h-4 w-4" />
                        {uploading ? "Subiendo..." : "Subir foto"}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={uploading}
                          onChange={(e) =>
                            handleFileUpload(
                              e,
                              "instrumentales",
                              setInstImageUrl
                            )
                          }
                        />
                      </label>
                      {instImageUrl && (
                        <img
                          src={instImageUrl}
                          alt="Vista previa"
                          className="h-12 w-12 rounded-lg border object-cover"
                        />
                      )}
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-xs font-medium text-gray-700">
                    <input
                      type="checkbox"
                      checked={instActive}
                      onChange={(e) => setInstActive(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-primary"
                    />
                    Visible en la página pública
                  </label>

                  <button
                    type="submit"
                    disabled={saving || uploading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#3c918e] disabled:opacity-60"
                  >
                    <Plus className="h-4 w-4" />
                    {saving
                      ? "Guardando..."
                      : editingId
                        ? "Guardar cambios"
                        : "Agregar instrumental"}
                  </button>
                </form>
              )}

              {/* FORM LISTAS DE CHEQUEO */}
              {activeTab === "checklist" && (
                <form onSubmit={handleSaveChecklist} className="mt-5 space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700">
                        Nivel
                      </label>
                      <select
                        value={chkLevel}
                        onChange={(e) =>
                          setChkLevel(e.target.value as IChecklistRow["level"])
                        }
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                      >
                        <option value="Departamental">Departamental</option>
                        <option value="Municipal">Municipal</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700">
                        Estado
                      </label>
                      <select
                        value={chkStatus}
                        onChange={(e) =>
                          setChkStatus(
                            e.target.value as IChecklistRow["status"]
                          )
                        }
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                      >
                        <option value="Disponible">Disponible</option>
                        <option value="Próximamente">Próximamente</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Departamento o Municipio *
                    </label>
                    <input
                      type="text"
                      required
                      value={chkName}
                      onChange={(e) => setChkName(e.target.value)}
                      placeholder="Ej. Córdoba, Montería, Sucre..."
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Entidad / Secretaría *
                    </label>
                    <input
                      type="text"
                      required
                      value={chkAuthority}
                      onChange={(e) => setChkAuthority(e.target.value)}
                      placeholder="Ej. Secretaría de Desarrollo de la Salud de Córdoba"
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700">
                      Puntos de chequeo (uno por línea) *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={chkItemsText}
                      onChange={(e) => setChkItemsText(e.target.value)}
                      placeholder={"Inscripción REPS vigente\nManual de bioseguridad"}
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-primary focus:bg-white"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-xs font-medium text-gray-700">
                    <input
                      type="checkbox"
                      checked={chkActive}
                      onChange={(e) => setChkActive(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-primary"
                    />
                    Visible en la página pública
                  </label>

                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#3c918e] disabled:opacity-60"
                  >
                    <Plus className="h-4 w-4" />
                    {saving
                      ? "Guardando..."
                      : editingId
                        ? "Guardar cambios"
                        : "Agregar lista de chequeo"}
                  </button>
                </form>
              )}
            </section>

            {/* Columna derecha: Listado existente */}
            <section className="space-y-3">
              {activeTab === "insumos" &&
                insumos.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {item.image_url ? (
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="h-12 w-12 shrink-0 rounded-xl border object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <BookOpen className="h-5 w-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-darkText">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {item.category} ·{" "}
                          {item.is_active ? "Visible" : "Oculto"}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(item.id);
                          setInsName(item.name);
                          setInsCategory(item.category);
                          setInsDescription(item.description);
                          setInsUsage(item.usage ?? "");
                          setInsImageUrl(item.image_url ?? "");
                          setInsActive(item.is_active);
                        }}
                        aria-label="Editar"
                        className="rounded-lg p-2 text-gray-500 hover:bg-surface hover:text-primary"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleDelete("insumos", item.id, item.name)
                        }
                        aria-label="Eliminar"
                        className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}

              {activeTab === "cursos" &&
                cursos.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-darkText">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        {item.category} · ${item.price.toLocaleString("es-CO")}{" "}
                        COP · {item.duration_hours}h ·{" "}
                        {item.is_active ? "Visible" : "Oculto"}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(item.id);
                          setCurTitle(item.title);
                          setCurCategory(item.category);
                          setCurPrice(item.price);
                          setCurHours(item.duration_hours);
                          setCurResolution(item.resolution_ref ?? "");
                          setCurDescription(item.description);
                          setCurTopicsText((item.topics ?? []).join("\n"));
                          setCurVideoUrl(item.video_url ?? "");
                          setCurActive(item.is_active);
                        }}
                        aria-label="Editar"
                        className="rounded-lg p-2 text-gray-500 hover:bg-surface hover:text-primary"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleDelete("cursos", item.id, item.title)
                        }
                        aria-label="Eliminar"
                        className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}

              {activeTab === "instrumentales" && (
                <>
                  {/* Filtro por categoría en columna derecha */}
                  <div className="flex flex-col gap-2 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                    <label
                      htmlFor="inst-filter-category"
                      className="text-xs font-bold text-darkText"
                    >
                      Filtrar por categoría
                    </label>
                    <select
                      id="inst-filter-category"
                      value={instFilterCategory}
                      onChange={(e) => setInstFilterCategory(e.target.value)}
                      className="rounded-xl border border-gray-200 bg-surface px-3 py-2 text-xs font-medium text-darkText outline-none focus:border-primary focus:bg-white"
                    >
                      <option value="ALL">
                        Todas las categorías ({instrumentales.length})
                      </option>
                      {INSTRUMENTAL_CATEGORIES.map((cat) => {
                        const count = instrumentales.filter(
                          (i) => i.category === cat
                        ).length;
                        return (
                          <option key={cat} value={cat}>
                            {cat} ({count})
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {instrumentales.filter(
                    (i) =>
                      instFilterCategory === "ALL" ||
                      i.category === instFilterCategory
                  ).length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center text-xs text-gray-500">
                      No hay instrumentales registrados en{" "}
                      <strong>{instFilterCategory}</strong> todavía.
                    </div>
                  ) : (
                    instrumentales
                      .filter(
                        (i) =>
                          instFilterCategory === "ALL" ||
                          i.category === instFilterCategory
                      )
                      .map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            {item.image_url ? (
                              <img
                                src={item.image_url}
                                alt={item.name}
                                className="h-12 w-12 shrink-0 rounded-xl border bg-white object-contain p-0.5"
                              />
                            ) : (
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Wrench className="h-5 w-5" />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="truncate text-sm font-bold text-darkText">
                                {item.name}
                                {item.step != null
                                  ? ` (Paso ${item.step})`
                                  : ""}
                              </p>
                              <p className="text-xs text-gray-500">
                                {item.category} ·{" "}
                                {item.is_active ? "Visible" : "Oculto"}
                              </p>
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(item.id);
                                setInstName(item.name);
                                setInstCategory(item.category);
                                setInstStep(
                                  item.step != null ? String(item.step) : ""
                                );
                                setInstFunction(item.function);
                                setInstTip(item.organization_tip);
                                setInstImageUrl(item.image_url ?? "");
                                setInstActive(item.is_active);
                              }}
                              aria-label="Editar"
                              className="rounded-lg p-2 text-gray-500 hover:bg-surface hover:text-primary"
                            >
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(
                                  "instrumentales",
                                  item.id,
                                  item.name
                                )
                              }
                              aria-label="Eliminar"
                              className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))
                  )}
                </>
              )}

              {activeTab === "checklist" &&
                checklists.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-darkText">
                        {item.name} ({item.level})
                      </p>
                      <p className="text-xs text-gray-500">
                        {item.status} · {item.items.length} ítems ·{" "}
                        {item.is_active ? "Visible" : "Oculto"}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(item.id);
                          setChkLevel(item.level);
                          setChkName(item.name);
                          setChkAuthority(item.authority);
                          setChkStatus(item.status);
                          setChkItemsText((item.items ?? []).join("\n"));
                          setChkActive(item.is_active);
                        }}
                        aria-label="Editar"
                        className="rounded-lg p-2 text-gray-500 hover:bg-surface hover:text-primary"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleDelete("checklist_regions", item.id, item.name)
                        }
                        aria-label="Eliminar"
                        className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
