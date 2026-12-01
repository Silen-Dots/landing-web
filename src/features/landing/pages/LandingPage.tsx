import { AppScreens } from "../components/AppScreens";
import { BusinessSection } from "../components/BusinessSection";
import { ContactsSection } from "../components/ContactsSection";
import { CounterQuestions } from "../components/CounterQuestions";
import { FaqSection } from "../components/FaqSection";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { usePageMotion } from "@/shared/motion";
import { GetTheApp } from "../components/GetTheApp";
import { Hero } from "../components/Hero";
import { HowItWorks } from "../components/HowItWorks";
import { LiveShareSection } from "../components/LiveShareSection";
import { PrivacySection } from "../components/PrivacySection";
import { ScannerSection } from "../components/ScannerSection";
import { SiteHeader } from "../components/SiteHeader";

export default function LandingPage() {
  usePageMotion();
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <CounterQuestions />
        <HowItWorks />
        <AppScreens />
        <ScannerSection />
        <LiveShareSection />
        <ContactsSection />
        <PrivacySection />
        <BusinessSection />
        <FaqSection />
        <GetTheApp />
      </main>
      <SiteFooter />
    </>
  );
}
