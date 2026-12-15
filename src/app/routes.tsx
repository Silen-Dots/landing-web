import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { BusinessLinkPage } from "@/features/business-link";
import { LandingPage, NotFoundPage } from "@/features/landing";
import { LegalPage } from "@/features/legal";
import { LiveLinkPage } from "@/features/live-link";

const TryAppPage = lazy(() => import("@/features/try-app").then((m) => ({ default: m.TryAppPage })));

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/try" element={
          <Suspense fallback={<div className="min-h-svh bg-paper" />}>
            <TryAppPage />
          </Suspense>
        } />
      <Route path="/privacy" element={<LegalPage slug="privacy" />} />
      <Route path="/terms" element={<LegalPage slug="terms" />} />
      <Route path="/b/:code" element={<BusinessLinkPage />} />
      <Route path="/l/:room" element={<LiveLinkPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
