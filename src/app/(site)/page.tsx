import Hero from "@/components/sections/Hero";
import CapacitacionesSection from "@/components/sections/CapacitacionesSection";
import InspeccionSection from "@/components/sections/InspeccionSection";
import JornadasSection from "@/components/sections/JornadasSection";
import ProductosPreview from "@/components/sections/ProductosPreview";

export default function Home() {
  return (
    <main>
      <Hero />
      <CapacitacionesSection />
      <InspeccionSection />
      <JornadasSection />
      <ProductosPreview />
    </main>
  );
}
