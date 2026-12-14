export type RichToken =
  | { kind: "text"; text: string }
  | { kind: "bold"; text: string }
  | { kind: "link"; text: string; href: string };

const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

const LINK = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+|https?:\/\/[^\s<]+|www\.[^\s<]+/g;
const TRAILING = /[.,;:!?)]+$/;
const PART = /^Part ([A-Z]):\s*(.+)$/;

export const formatDate = (iso: string) => DATE_FORMAT.format(new Date(iso));

export const parsePart = (heading: string) => {
  const match = PART.exec(heading);
  return match ? { label: `Part ${match[1]}`, title: match[2] } : null;
};

const slugify = (text: string) =>
  text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function headingIds(headings: string[]) {
  const seen = new Map<string, number>();
  return headings.map((heading) => {
    const base = slugify(heading) || "section";
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count ? `${base}-${count + 1}` : base;
  });
}

const hrefFor = (url: string) =>
  url.startsWith("http") ? url : url.startsWith("www.") ? `https://${url}` : `mailto:${url}`;

function linkify(text: string, out: RichToken[]) {
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const url = match[0].replace(TRAILING, "");
    const start = match.index;
    if (start > last) out.push({ kind: "text", text: text.slice(last, start) });
    out.push({ kind: "link", text: url, href: hrefFor(url) });
    last = start + url.length;
  }
  if (last < text.length) out.push({ kind: "text", text: text.slice(last) });
}

export function tokenize(text: string) {
  const out: RichToken[] = [];
  text.split(/<b>(.*?)<\/b>/g).forEach((part, i) => {
    if (i % 2 === 1) out.push({ kind: "bold", text: part });
    else linkify(part, out);
  });
  return out;
}
