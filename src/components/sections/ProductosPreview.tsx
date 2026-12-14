"use client";

import Link from "next/link";
import { BookOpen, Sparkles, ArrowRight } from "lucide-react";
import { mockProducts } from "@/components/mock/data";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { IProduct } from "@/types";

interface IProductosPreviewProps {
  products?: IProduct[];
}

export default function ProductosPreview({
  products = mockProducts,
}: IProductosPreviewProps) {
  const { lang, t } = useLanguage();
  const isEn = lang === "EN";

  return (
    <section
      id="productos"
      className="scroll-mt-16 bg-primary/[0.04] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-accent shadow-sm ring-1 ring-accent/25">
              {t.insumos.badge}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-darkText sm:text-4xl">
              {t.insumos.title}
            </h2>
            <p className="mt-4 text-gray-600">{t.insumos.subtitle}</p>
          </div>
          <Link
            href="/productos"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
          >
            {t.insumos.viewAll} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((product) => {
            const hasRealImage =
              product.image?.asset?.url &&
              !product.image.asset.url.includes("placeholder");
            const name = (isEn && product.nameEn) || product.name;
            const category = (isEn && product.categoryEn) || product.category;
            const description =
              (isEn && product.descriptionEn) || product.description;
            const usage = (isEn && product.usageEn) || product.usage;
            return (
              <Link
                key={product._id}
                href={`/productos/${product.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white/95 shadow-sm transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
              >
                <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-primary/15 via-surface to-accent/15">
                  <span className="absolute right-3 top-3 z-10 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-primary shadow-sm">
                    {category}
                  </span>
                  {hasRealImage ? (
                    <div className="flex h-full w-full items-center justify-center bg-white p-3">
                      <img
                        src={product.image.asset.url}
                        alt={name}
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <Sparkles className="h-14 w-14 text-primary/50 transition group-hover:scale-110 group-hover:text-primary" />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-bold text-darkText group-hover:text-primary">
                    {name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-gray-600">
                    {description}
                  </p>

                  {usage && (
                    <p className="mt-3 rounded-xl bg-surface px-3 py-2 text-xs text-gray-600">
                      <strong className="font-semibold text-primary">
                        {t.insumos.usageLabel}
                      </strong>{" "}
                      {usage}
                    </p>
                  )}

                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 text-xs font-semibold text-primary">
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
      </div>
    </section>
  );
}
