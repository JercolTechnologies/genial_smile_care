import Hero from "@/components/sections/Hero";
import CapacitacionesSection from "@/components/sections/CapacitacionesSection";
import InspeccionSection from "@/components/sections/InspeccionSection";
import JornadasSection from "@/components/sections/JornadasSection";
import ProductosPreview from "@/components/sections/ProductosPreview";
import ConsultasOnlineSection from "@/components/sections/ConsultasOnlineSection";
import QuienesSomosSection from "@/components/sections/QuienesSomosSection";
import {
  getCursos,
  getInsumos,
  getInstrumentales,
  getChecklistRegions,
  getResoluciones,
} from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [cursos, insumos, instrumentales, checklistRegions, resoluciones] =
    await Promise.all([
      getCursos(),
      getInsumos(),
      getInstrumentales(),
      getChecklistRegions(),
      getResoluciones(),
    ]);

  return (
    <main>
      <Hero />
      <CapacitacionesSection
        courses={cursos}
        instrumentales={instrumentales}
      />
      <InspeccionSection
        resolutions={resoluciones}
        checklistRegions={checklistRegions}
      />
      <JornadasSection />
      <ProductosPreview products={insumos} />
      <ConsultasOnlineSection />
      <QuienesSomosSection />
    </main>
  );
}
