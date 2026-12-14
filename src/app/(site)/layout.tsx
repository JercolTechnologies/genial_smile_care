import Image from "next/image";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ChatWidget from "@/components/ui/ChatWidget";
import PrivacyNoticeModal from "@/components/ui/PrivacyNoticeModal";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider>
      <div className="relative flex min-h-screen flex-col bg-surface font-sans text-darkText">
        {/* Marca de agua institucional de fondo (isotipo búho-diente) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 flex select-none items-center justify-center overflow-hidden"
        >
          <Image
            src="/images/isotipo-buho.png"
            alt=""
            width={496}
            height={700}
            className="h-[72vh] max-h-[680px] w-auto opacity-[0.42] contrast-[1.06]"
          />
        </div>

        <Navbar />
        <div className="relative z-10 flex-1">{children}</div>
        <Footer />
        <ChatWidget />
        <PrivacyNoticeModal />
      </div>
    </LanguageProvider>
  );
}
