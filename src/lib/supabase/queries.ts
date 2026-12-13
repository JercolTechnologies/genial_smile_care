import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  mockCourses,
  mockProducts,
  mockInstrumentales,
  mockChecklistRegions,
  mockResolutions,
} from "@/components/mock/data";
import type {
  ICourse,
  IProduct,
  IInstrumental,
  InstrumentalCategory,
  IChecklistRegion,
  IResolution,
} from "@/types";

export async function getCursos(): Promise<ICourse[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return mockCourses;

    const { data, error } = await supabase
      .from("cursos")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return mockCourses;

    return data.map((row) => ({
      _id: row.id,
      slug: row.slug,
      title: row.title,
      category: row.category as ICourse["category"],
      description: row.description,
      price: row.price,
      currency: "COP",
      platformAccess: row.platform_access,
      durationHours: row.duration_hours,
      resolutionRef: row.resolution_ref ?? undefined,
      topics: Array.isArray(row.topics) ? row.topics : [],
      icon: row.icon ?? "shield",
      videoUrl: row.video_url ?? undefined,
      imageUrl: row.image_url ?? undefined,
      featured: Boolean(row.featured),
    }));
  } catch {
    return mockCourses;
  }
}

export async function getInsumos(): Promise<IProduct[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return mockProducts;

    const { data, error } = await supabase
      .from("insumos")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return mockProducts;

    return data.map((row) => ({
      _id: row.id,
      slug: row.slug,
      name: row.name,
      category: row.category,
      description: row.description,
      usage: row.usage ?? undefined,
      image: { asset: { url: row.image_url ?? "" } },
    }));
  } catch {
    return mockProducts;
  }
}

export async function getInsumoBySlug(slug: string): Promise<IProduct | null> {
  const items = await getInsumos();
  return items.find((item) => item.slug === slug) ?? null;
}

export async function getInstrumentales(): Promise<IInstrumental[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return mockInstrumentales;

    const { data, error } = await supabase
      .from("instrumentales")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return mockInstrumentales;

    return data.map((row) => ({
      _id: row.id,
      name: row.name,
      category: row.category as InstrumentalCategory,
      step: row.step ?? undefined,
      function: row.function,
      organizationTip: row.organization_tip,
      imageUrl: row.image_url ?? undefined,
    }));
  } catch {
    return mockInstrumentales;
  }
}

export async function getChecklistRegions(): Promise<IChecklistRegion[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return mockChecklistRegions;

    const { data, error } = await supabase
      .from("checklist_regions")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return mockChecklistRegions;

    return data.map((row) => ({
      _id: row.id,
      level: row.level as IChecklistRegion["level"],
      name: row.name,
      authority: row.authority,
      status: row.status as IChecklistRegion["status"],
      items: Array.isArray(row.items) ? row.items : [],
    }));
  } catch {
    return mockChecklistRegions;
  }
}

export async function getResoluciones(): Promise<IResolution[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return mockResolutions;

    const { data, error } = await supabase
      .from("resoluciones")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return mockResolutions;

    return data.map((row) => ({
      _id: row.id,
      code: row.code,
      entity: row.entity,
      title: row.title,
      appliesTo: (Array.isArray(row.applies_to)
        ? row.applies_to
        : []) as IResolution["appliesTo"],
      summary: row.summary,
      keyRequirements: Array.isArray(row.key_requirements)
        ? row.key_requirements
        : [],
    }));
  } catch {
    return mockResolutions;
  }
}
