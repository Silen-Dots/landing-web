import { Route, Routes } from "react-router-dom";
import { BusinessLinkPage } from "@/features/business-link";
import { CounterQrPage } from "@/features/counter-qr";
import { LandingPage, NotFoundPage } from "@/features/landing";
import { LegalPage } from "@/features/legal";
import { LiveLinkPage } from "@/features/live-link";
import { TryAppPage } from "@/features/try-app";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/try" element={<TryAppPage />} />
      <Route path="/counter-qr" element={<CounterQrPage />} />
      <Route path="/privacy" element={<LegalPage slug="privacy" />} />
      <Route path="/terms" element={<LegalPage slug="terms" />} />
      <Route path="/b/:code" element={<BusinessLinkPage />} />
      <Route path="/l/:room" element={<LiveLinkPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
