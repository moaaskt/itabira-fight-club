import { useEffect } from "react";

import { initAnalytics } from "@/lib/analytics";

import { FloatingContact } from "./FloatingContact";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ContactSection } from "./landing/ContactSection";
import { GallerySection } from "./landing/GallerySection";
import { Hero } from "./landing/Hero";
import { KidsSection } from "./landing/KidsSection";
import { LocationSection } from "./landing/LocationSection";
import { Modalities } from "./landing/Modalities";
import { ProfessorSection } from "./landing/ProfessorSection";
import { ScheduleSection } from "./landing/ScheduleSection";
import { StorySection } from "./landing/StorySection";
import { ValuesMarquee } from "./landing/ValuesMarquee";

export function LandingPage() {
  useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <>
      <a
        href="#conteudo"
        className="fixed left-4 top-3 z-[100] -translate-y-24 bg-primary px-4 py-3 font-body text-sm font-semibold text-primary-foreground transition-transform focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <ValuesMarquee />
        <Modalities />
        <ScheduleSection />
        <KidsSection />
        <StorySection />
        <ProfessorSection />
        <GallerySection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
