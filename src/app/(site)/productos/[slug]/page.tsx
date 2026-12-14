import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Sparkles, CheckCircle2 } from "lucide-react";
import { getInsumos } from "@/lib/supabase/queries";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const allItems = await getInsumos();
  const product = allItems.find((item) => item.slug === slug);
  if (!product) {
    notFound();
  }

  const related = allItems.filter((item) => item._id !== product._id).slice(0, 3);
  const hasRealImage =
    product.image?.asset?.url &&
    !product.image.asset.url.includes("placeholder");

  return (
    <main className="min-h-screen bg-primary/[0.04] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/productos"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-[#3c918e]"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a la guía de insumos
        </Link>

        <article className="mt-6 overflow-hidden rounded-3xl border border-primary/15 bg-white/95 shadow-sm">
          <div className="grid md:grid-cols-2">
            <div className="relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-primary/15 via-surface to-accent/15 text-center">
              <span className="absolute left-5 top-5 z-10 rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-primary shadow-sm">
                {product.category}
              </span>
              {hasRealImage ? (
                <div className="flex h-full w-full items-center justify-center bg-white p-6">
                  <img
                    src={product.image.asset.url}
                    alt={product.name}
                    className="max-h-80 w-full object-contain"
                  />
                </div>
              ) : (
                <div className="p-10">
                  <Sparkles className="mx-auto h-20 w-20 text-primary/60" />
                  <span className="mt-4 inline-block rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-gray-500">
                    Ficha didáctica de higiene oral
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between p-8 sm:p-10">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent">
                  <BookOpen className="h-3.5 w-3.5" />
                  Material educativo
                </span>
                <h1 className="mt-3 text-3xl font-extrabold text-darkText">
                  {product.name}
                </h1>
                <p className="mt-4 leading-relaxed text-gray-600">
                  {product.description}
                </p>

                {product.usage && (
                  <div className="mt-6 rounded-2xl border border-primary/15 bg-surface p-4">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                      <CheckCircle2 className="h-4 w-4" />
                      Uso recomendado
                    </p>
                    <p className="mt-2 text-sm text-gray-700">{product.usage}</p>
                  </div>
                )}
              </div>

              <div className="mt-8 border-t border-gray-100 pt-6">
                <p className="mb-3 text-xs text-gray-500">
                  ¿Necesitas orientación profesional sobre este insumo?
                </p>
                <WhatsAppButton
                  message={`Hola Genial Smile Care, estoy viendo la ficha didáctica de "${product.name}" y me gustaría recibir orientación.`}
                  size="md"
                />
              </div>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="text-xl font-bold text-darkText">
              Otras fichas de la guía
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item._id}
                  href={`/productos/${item.slug}`}
                  className="rounded-2xl border border-gray-100 bg-white/95 p-5 shadow-sm transition hover:border-primary/30 hover:shadow-md"
                >
                  <span className="text-[11px] font-semibold text-primary">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-bold text-darkText">{item.name}</h3>
                  <p className="mt-2 line-clamp-2 text-xs text-gray-600">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
