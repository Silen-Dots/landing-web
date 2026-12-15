import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build, type Plugin, type ResolvedConfig, type Rolldown } from "vite";
import { formatDate, headingIds, tokenize } from "../src/features/legal/format.ts";
import type { LegalBlock, LegalDocument } from "../src/features/legal/types.ts";

const SLUGS = ["privacy", "terms"] as const;

const LEGAL_PAGES = {
  privacy: {
    title: "Privacy Policy — SilenDot",
    description: "Read the Privacy Policy for the SilenDot app and silendot.com, from Vyomnexara Consulting LLP.",
  },
  terms: {
    title: "Terms of Use — SilenDot",
    description: "Read the Terms of Use for the SilenDot app and silendot.com, from Vyomnexara Consulting LLP.",
  },
};

const TRY_PAGE = {
  title: "Try SilenDot in your browser",
  description:
    "Try SilenDot before you install it. These are the app’s screens, rebuilt to run in your browser with sample details. Nothing you type or tap leaves this tab.",
};

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escape = (text: string) => text.replace(/[&<>"]/g, (c) => ENTITIES[c] ?? c);

const rich = (text: string) =>
  tokenize(text)
    .map((token) =>
      token.kind === "bold"
        ? `<strong>${escape(token.text)}</strong>`
        : token.kind === "link"
          ? `<a href="${escape(token.href)}">${escape(token.text)}</a>`
          : escape(token.text),
    )
    .join("");

const block = (b: LegalBlock) =>
  b.kind === "text"
    ? `<p>${rich(b.text)}</p>`
    : b.kind === "subheading"
      ? `<h3>${rich(b.text)}</h3>`
      : `<ul>${b.items.map((item) => `<li>${rich(item)}</li>`).join("")}</ul>`;

function render(doc: LegalDocument) {
  const ids = headingIds(doc.sections.map((s) => s.heading));
  const sections = doc.sections
    .map((s, i) => `<section id="${ids[i]}"><h2>${escape(s.heading)}</h2>${s.blocks.map(block).join("")}</section>`)
    .join("");
  return `<main><h1>${escape(doc.title)}</h1><p>Effective ${formatDate(doc.effectiveAt)}</p>${sections}</main>`;
}

interface Head {
  path: string;
  title?: string;
  description?: string;
}

const setMeta = (html: string, name: string, content: string) =>
  html.replace(
    new RegExp(`(<meta\\s+(?:name|property)="${name}"\\s+content=")[^"]*(")`),
    (_, before: string, after: string) => `${before}${escape(content)}${after}`,
  );

function withHead(shell: string, siteUrl: string, { path: route, title, description }: Head) {
  const url = `${siteUrl}${route}`;
  let html = shell.replace(
    "</title>",
    () => `</title>\n    <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />`,
  );
  if (title) {
    html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(title)}</title>`);
    html = setMeta(html, "og:title", title);
  }
  if (description) {
    html = setMeta(html, "description", description);
    html = setMeta(html, "og:description", description);
  }
  return html;
}

const json = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

const withBody = (html: string, body: string) =>
  html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);

const withLegal = (html: string, doc: LegalDocument) =>
  html.replace(
    '<div id="root"></div>',
    () =>
      `<div id="root"></div><noscript>${render(doc)}</noscript><script type="application/json" id="legal-doc">${json(doc)}</script>`,
  );

async function fetchDoc(api: string, slug: string) {
  const response = await fetch(`${api}/legal/${slug}`, { signal: AbortSignal.timeout(15_000) });
  const body = (await response.json()) as { success: boolean; message?: string; data: LegalDocument };
  if (!response.ok || !body.success) throw new Error(body.message ?? `HTTP ${response.status}`);
  return body.data;
}

interface ServerEntry {
  SITE_URL: string;
  render: (path: string) => Promise<string>;
  structuredData: (description: string) => unknown;
}

async function loadServerEntry(config: ResolvedConfig): Promise<ServerEntry> {
  const outDir = path.join(config.root, "node_modules/.prerender");
  await build({
    root: config.root,
    base: config.base,
    mode: config.mode,
    logLevel: "warn",
    build: { ssr: "src/entry-server.ts", outDir, emptyOutDir: true, copyPublicDir: false },
  });
  return (await import(pathToFileURL(path.join(outDir, "entry-server.js")).href)) as ServerEntry;
}

function pageChunks(bundle: Rolldown.OutputBundle, entry: string) {
  const chunk = Object.values(bundle).find((c) => c.type === "chunk" && c.facadeModuleId?.endsWith(entry));
  return chunk?.type === "chunk" ? [chunk.fileName, ...chunk.imports] : [];
}

export function prerender(api: string): Plugin {
  let config: ResolvedConfig;
  return {
    name: "prerender",
    apply: (userConfig, { command }) => command === "build" && !userConfig.build?.ssr,
    configResolved(resolved) {
      config = resolved;
    },
    async writeBundle(options, bundle) {
      const dir = options.dir ?? "dist";
      const write = (file: string, html: string) => writeFile(path.join(dir, file), html);
      const shell = await readFile(path.join(dir, "index.html"), "utf8");
      const app = await loadServerEntry(config);
      const description = /<meta\s+name="description"\s+content="([^"]*)"/.exec(shell)?.[1] ?? "";

      const home = withHead(shell, app.SITE_URL, { path: "" }).replace(
        "</head>",
        () => `  <script type="application/ld+json">${json(app.structuredData(description))}</script>\n  </head>`,
      );
      await write("index.html", withBody(home, await app.render("")));
      const preloads = pageChunks(bundle, "features/try-app/index.ts")
        .filter((file) => !shell.includes(file))
        .map((file) => `  <link rel="modulepreload" crossorigin href="${config.base}${file}" />\n  `)
        .join("");
      const tryPage = withHead(shell, app.SITE_URL, { path: "try", ...TRY_PAGE }).replace("</head>", () => `${preloads}</head>`);
      await write("try.html", withBody(tryPage, await app.render("try")));
      await write("404.html", shell.replace("</title>", () => '</title>\n    <meta name="robots" content="noindex" />'));

      await Promise.all(
        SLUGS.map(async (slug) => {
          const page = { path: slug, ...LEGAL_PAGES[slug] };
          let html = withHead(shell, app.SITE_URL, page);
          try {
            const doc = await fetchDoc(api, slug);
            const title = `${doc.title} — SilenDot`;
            html = withLegal(withHead(shell, app.SITE_URL, { ...page, title, description: doc.summary || page.description }), doc);
          } catch (err) {
            this.warn(`${slug}: served without prerendered text (${err instanceof Error ? err.message : err})`);
          }
          await write(`${slug}.html`, html);
        }),
      );
    },
  };
}
