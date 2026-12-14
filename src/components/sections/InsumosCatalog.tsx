"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Sparkles, ArrowRight } from "lucide-react";
import type { IProduct } from "@/types";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface IInsumosCatalogProps {
  items: IProduct[];
}

export default function InsumosCatalog({ items }: IInsumosCatalogProps) {
  const { lang, t } = useLanguage();
  const isEn = lang === "EN";
  const categoryPairs = Array.from(
    new Map(
      items.map((i) => [i.category, (isEn && i.categoryEn) || i.category])
    ).entries()
  );
  const categories = ["__ALL__", ...categoryPairs.map(([key]) => key)];
  const categoryLabelMap = Object.fromEntries(categoryPairs);
  const [activeCategory, setActiveCategory] = useState<string>("__ALL__");

  const filtered =
    activeCategory === "__ALL__"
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
              {category === "__ALL__"
                ? t.insumos.allFilter
                : (categoryLabelMap[category] ?? category)}
            </button>
          );
        })}
      </div>

      {/* Grid de fichas didácticas */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const name = (isEn && item.nameEn) || item.name;
          const category = (isEn && item.categoryEn) || item.category;
          const description = (isEn && item.descriptionEn) || item.description;
          const usage = (isEn && item.usageEn) || item.usage;
          return (
            <Link
              key={item._id}
              href={`/productos/${item.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white/95 shadow-sm transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
            >
              <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-primary/15 via-surface to-accent/15">
                <span className="absolute right-3 top-3 z-10 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-primary shadow-sm">
                  {category}
                </span>
                {item.image?.asset?.url &&
                !item.image.asset.url.includes("placeholder") ? (
                  <div className="flex h-full w-full items-center justify-center bg-white p-3">
                    <img
                      src={item.image.asset.url}
                      alt={name}
                      className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <Sparkles className="h-14 w-14 text-primary/50 transition group-hover:scale-110 group-hover:text-primary" />
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-lg font-bold text-darkText group-hover:text-primary">
                  {name}
                </h2>
                <p className="mt-2 flex-1 text-sm text-gray-600">
                  {description}
                </p>

                {usage && (
                  <p className="mt-4 rounded-xl bg-surface px-3.5 py-2.5 text-xs text-gray-600">
                    <strong className="font-semibold text-primary">
                      {t.insumos.usageLabel}
                    </strong>{" "}
                    {usage}
                  </p>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 text-xs font-semibold text-primary">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4" />
                    {t.insumos.cardFooter}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Banner de consulta */}
      <div className="mt-14 flex flex-col gap-4 rounded-3xl border border-primary/15 bg-white/95 p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h3 className="text-lg font-bold text-darkText">
            {t.insumos.helpTitle}
          </h3>
          <p className="mt-1 text-sm text-gray-600">{t.insumos.helpDesc}</p>
        </div>
        <WhatsAppButton
          message={t.insumos.helpMsg}
          size="md"
          className="shrink-0"
        />
      </div>
    </div>
  );
}
