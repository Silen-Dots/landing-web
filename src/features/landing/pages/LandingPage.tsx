import { FeaturesSection } from "../components/FeaturesSection";
import { FaqSection } from "../components/FaqSection";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { usePageMotion } from "@/shared/motion";
import { GetTheApp } from "../components/GetTheApp";
import { Hero } from "../components/Hero";
import { PrivacySection } from "../components/PrivacySection";
import { StartHero } from "../components/StartHero";
import { SiteHeader } from "../components/SiteHeader";

export default function LandingPage() {
  usePageMotion();
  return (
    <>
      <SiteHeader />
      <main>
        <StartHero />
        <Hero />
        <FeaturesSection />
        <PrivacySection />
        <FaqSection />
        <GetTheApp />
      </main>
      <SiteFooter />
    </>
  );
}
