import { StrictMode, createElement } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export { structuredData } from "@/app/structuredData";
export { SITE_URL } from "@/shared/config/links";

const BASE = import.meta.env.BASE_URL;

export const render = (path: string) =>
  renderToString(
    createElement(
      StrictMode,
      null,
      createElement(StaticRouter, { basename: BASE, location: `${BASE}${path}` }, createElement(App)),
    ),
  );
