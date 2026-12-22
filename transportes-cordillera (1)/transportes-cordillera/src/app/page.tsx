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
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header />
      <main className="flex-1">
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
    </div>
  );
}
