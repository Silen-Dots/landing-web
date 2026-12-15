import { StrictMode, createElement } from "react";
import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export { structuredData } from "@/app/structuredData";
export { SITE_URL } from "@/shared/config/links";

const BASE = import.meta.env.BASE_URL;

export async function render(path: string) {
  const { prelude } = await prerender(
    createElement(
      StrictMode,
      null,
      createElement(StaticRouter, { basename: BASE, location: `${BASE}${path}` }, createElement(App)),
    ),
    { progressiveChunkSize: Infinity },
  );
  return new Response(prelude).text();
}
