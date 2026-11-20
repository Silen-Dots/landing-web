import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  // host: true listens on every interface, so phones on the same Wi-Fi
  // can open the dev server at http://<this-mac-ip>:5174.
  server: { port: 5174, host: true },
});
