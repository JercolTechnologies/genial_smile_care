"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Sparkles, ArrowRight } from "lucide-react";
import type { IProduct } from "@/types";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

interface IInsumosCatalogProps {
  items: IProduct[];
}

export default function InsumosCatalog({ items }: IInsumosCatalogProps) {
  const categories = ["Todos", ...Array.from(new Set(items.map((i) => i.category)))];
  const [activeCategory, setActiveCategory] = useState<string>("Todos");

  const filtered =
    activeCategory === "Todos"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Filtros por categoría */}
      <div className="mt-8 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap">
        {categories.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                isActive
                  ? "bg-primary text-white shadow-sm shadow-primary/30"
                  : "bg-white/95 text-gray-600 ring-1 ring-gray-200/80 hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Grid de fichas didácticas */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <Link
            key={item._id}
            href={`/productos/${item.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white/95 shadow-sm transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
          >
            <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-primary/15 via-surface to-accent/15">
              <span className="absolute right-3 top-3 z-10 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-primary shadow-sm">
                {item.category}
              </span>
              {item.image?.asset?.url &&
              !item.image.asset.url.includes("placeholder") ? (
                <img
                  src={item.image.asset.url}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              ) : (
                <Sparkles className="h-14 w-14 text-primary/50 transition group-hover:scale-110 group-hover:text-primary" />
              )}
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h2 className="text-lg font-bold text-darkText group-hover:text-primary">
                {item.name}
              </h2>
              <p className="mt-2 flex-1 text-sm text-gray-600">
                {item.description}
              </p>

              {item.usage && (
                <p className="mt-4 rounded-xl bg-surface px-3.5 py-2.5 text-xs text-gray-600">
                  <strong className="font-semibold text-primary">
                    Uso recomendado:
                  </strong>{" "}
                  {item.usage}
                </p>
              )}

              <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 text-xs font-semibold text-primary">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4" />
                  Ver ficha didáctica
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Banner de consulta */}
      <div className="mt-14 flex flex-col gap-4 rounded-3xl border border-primary/15 bg-white/95 p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h3 className="text-lg font-bold text-darkText">
            ¿Tienes dudas sobre qué insumo de higiene oral recomendar o usar?
          </h3>
          <p className="mt-1 text-sm text-gray-600">
            Escríbenos y recibe orientación profesional según la edad o
            necesidad clínica.
          </p>
        </div>
        <WhatsAppButton
          message="Hola Genial Smile Care, estuve revisando la guía didáctica de insumos de higiene oral y quisiera recibir orientación."
          size="md"
          className="shrink-0"
        />
      </div>
    </div>
  );
}
