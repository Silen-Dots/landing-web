import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "vite";
import { formatDate, headingIds, tokenize } from "../src/features/legal/format.ts";
import type { LegalBlock, LegalDocument } from "../src/features/legal/types.ts";

const SLUGS = ["privacy", "terms"] as const;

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

function inject(shell: string, doc: LegalDocument) {
  const json = JSON.stringify(doc).replace(/</g, "\\u003c");
  let html = shell.replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(doc.title)} — SilenDot</title>`);
  html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escape(doc.title)} — SilenDot$2`);
  if (doc.summary) {
    html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${escape(doc.summary)}$2`);
    html = html.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escape(doc.summary)}$2`);
  }
  return html.replace(
    '<div id="root"></div>',
    `<div id="root"></div><noscript>${render(doc)}</noscript><script type="application/json" id="legal-doc">${json}</script>`,
  );
}

async function fetchDoc(api: string, slug: string) {
  const response = await fetch(`${api}/legal/${slug}`, { signal: AbortSignal.timeout(15_000) });
  const body = (await response.json()) as { success: boolean; message?: string; data: LegalDocument };
  if (!response.ok || !body.success) throw new Error(body.message ?? `HTTP ${response.status}`);
  return body.data;
}

export function prerenderLegal(api: string): Plugin {
  return {
    name: "prerender-legal",
    apply: "build",
    async writeBundle(options) {
      const dir = options.dir ?? "dist";
      const shell = await readFile(path.join(dir, "index.html"), "utf8");
      await Promise.all(
        SLUGS.map(async (slug) => {
          let html = shell;
          try {
            html = inject(shell, await fetchDoc(api, slug));
          } catch (err) {
            this.warn(`${slug}: served without prerendered text (${err instanceof Error ? err.message : err})`);
          }
          await writeFile(path.join(dir, `${slug}.html`), html);
        }),
      );
    },
  };
}
