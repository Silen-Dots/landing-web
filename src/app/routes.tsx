import { Route, Routes } from "react-router-dom";
import { BusinessLinkPage } from "@/features/business-link";
import { LandingPage, NotFoundPage } from "@/features/landing";
import { LegalPage, PRIVACY, TERMS } from "@/features/legal";
import { LiveLinkPage } from "@/features/live-link";
import { TryAppPage } from "@/features/try-app";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/try" element={<TryAppPage />} />
      <Route path="/privacy" element={<LegalPage document={PRIVACY} />} />
      <Route path="/terms" element={<LegalPage document={TERMS} />} />
      <Route path="/b/:code" element={<BusinessLinkPage />} />
      <Route path="/l/:room" element={<LiveLinkPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
