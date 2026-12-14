import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { prerenderLegal } from "./scripts/prerender-legal.ts";
import { LOCAL_API_TARGET, PRODUCTION_API } from "./src/shared/api/endpoints.ts";

export default defineConfig(({ mode }) => ({
  base: process.env.BASE_PATH ?? "/",
  plugins: [
    react(),
    tailwindcss(),
    prerenderLegal(loadEnv(mode, process.cwd(), "VITE_").VITE_API_BASE_URL?.trim() || PRODUCTION_API),
  ],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  // host: true listens on every interface, so phones on the same Wi-Fi
  // can open the dev server at http://<this-mac-ip>:5174.
  server: { port: 5174, host: true, proxy: { "/api": LOCAL_API_TARGET } },
}));
