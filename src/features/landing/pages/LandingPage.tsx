import { useSearchParams } from "react-router-dom";
import { Inauguration } from "@/features/inauguration";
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
  const [params, setParams] = useSearchParams();
  const inaugurate = params.has("inaugurate");

  const finish = () =>
    setParams(
      (next) => {
        next.delete("inaugurate");
        return next;
      },
      { replace: true },
    );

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
      {inaugurate && <Inauguration onDone={finish} />}
    </>
  );
}
