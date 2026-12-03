import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { HistorySection } from "@/components/HistorySection";
import { MissionValuesSection } from "@/components/MissionValuesSection";
import { RoutesSection } from "@/components/RoutesSection";
import { CommitmentSection } from "@/components/CommitmentSection";
import { SocialSection } from "@/components/SocialSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  return (
    <>
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Saltar al contenido principal
      </a>
      <Header />
      <main id="contenido-principal" className="flex-1">
        <HeroSection />
        <HistorySection />
        <MissionValuesSection />
        <RoutesSection />
        <CommitmentSection />
        <SocialSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
