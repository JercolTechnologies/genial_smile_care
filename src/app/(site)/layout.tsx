import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-surface font-sans text-darkText">
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
