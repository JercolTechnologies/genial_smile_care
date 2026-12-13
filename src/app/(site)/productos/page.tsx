import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getInsumos } from "@/lib/supabase/queries";
import InsumosCatalog from "@/components/sections/InsumosCatalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insumos de Higiene Oral | Genial Smile Care",
  description:
    "Guía didáctica sobre insumos e implementos recomendados para el cuidado y la higiene bucal.",
};

export default async function ProductosPage() {
  const insumos = await getInsumos();

  return (
    <main className="min-h-screen bg-primary/[0.04] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/#productos"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-[#3c918e]"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Link>

        <div className="mt-6 max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-accent shadow-sm ring-1 ring-accent/25">
            Insumos de Higiene Oral · Uso Didáctico
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-darkText sm:text-4xl">
            Guía didáctica de insumos de higiene oral
          </h1>
          <p className="mt-3 text-gray-600">
            Explora nuestras fichas educativas sobre los implementos esenciales
            para una correcta higiene bucal en niños, jóvenes y adultos.
          </p>
        </div>

        <InsumosCatalog items={insumos} />
      </div>
    </main>
  );
}
