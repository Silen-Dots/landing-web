import { Route, Routes } from "react-router-dom";
import { BusinessLinkPage } from "@/features/business-link";
import { CounterQrPage } from "@/features/counter-qr";
import { LandingPage, NotFoundPage } from "@/features/landing";
import { LegalPage, PRIVACY, TERMS } from "@/features/legal";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/counter-qr" element={<CounterQrPage />} />
      <Route path="/privacy" element={<LegalPage document={PRIVACY} />} />
      <Route path="/terms" element={<LegalPage document={TERMS} />} />
      <Route path="/b/:code" element={<BusinessLinkPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
