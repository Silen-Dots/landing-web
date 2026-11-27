import { Route, Routes } from "react-router-dom";
import { CounterQrPage } from "@/features/counter-qr";
import { LandingPage, NotFoundPage } from "@/features/landing";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/counter-qr" element={<CounterQrPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
