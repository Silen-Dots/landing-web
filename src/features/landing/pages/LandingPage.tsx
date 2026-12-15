import { useEffect } from "react";
import { FeaturesSection } from "../components/FeaturesSection";
import { FaqSection } from "../components/FaqSection";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { usePageMotion } from "@/shared/motion";
import { Hero } from "../components/Hero";
import { PrivacySection } from "../components/PrivacySection";
import { StartHero } from "../components/StartHero";
import { SiteHeader } from "../components/SiteHeader";

export default function LandingPage() {
  usePageMotion();

  useEffect(() => {
    document.title = "SilenDot: Share your contact details by barcode or QR code";
  }, []);

  return (
    <>
      <SiteHeader />
      <main>
        <StartHero />
        <Hero />
        <FeaturesSection />
        <PrivacySection />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}
