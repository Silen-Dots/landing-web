import { useCallback, useEffect, useMemo, useState } from "react";
import { ApiError, api } from "@/shared/api";
import { SimpleHeader } from "@/shared/components/SimpleHeader";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { formatDate, headingIds, parsePart, tokenize } from "../format";
import type { LegalBlock, LegalDocument, LegalSection, LegalSlug } from "../types";

const FALLBACK_TITLES: Record<LegalSlug, string> = {
  privacy: "Privacy Policy",
  terms: "Terms of Use",
};

const DETAILS_HEADING = "Document details";

function readPrerendered(slug: LegalSlug) {
  const text = document.getElementById("legal-doc")?.textContent;
  if (!text) return null;
  try {
    const doc = JSON.parse(text) as LegalDocument;
    return doc.slug === slug ? doc : null;
  } catch {
    return null;
  }
}

function Rich({ text }: { text: string }) {
  return (
    <>
      {tokenize(text).map((token, i) => {
        if (token.kind === "bold") {
          return (
            <strong key={i} className="font-semibold text-ink">
              {token.text}
            </strong>
          );
        }
        if (token.kind === "link") {
          return (
            <a
              key={i}
              href={token.href}
              className="font-medium break-words text-ink underline decoration-brand-500 decoration-2 underline-offset-2 hover:text-brand-500"
            >
              {token.text}
            </a>
          );
        }
        return token.text;
      })}
    </>
  );
}

function Block({ block, compact = false }: { block: LegalBlock; compact?: boolean }) {
  switch (block.kind) {
    case "text":
      return (
        <p className={compact ? "mt-1" : "mt-3 leading-relaxed text-ink-soft"}>
          <Rich text={block.text} />
        </p>
      );
    case "subheading":
      return (
        <h3 className="mt-6 font-bold text-ink">
          <Rich text={block.text} />
        </h3>
      );
    case "list":
      return compact ? (
        <ul className="mt-2 space-y-1">
          {block.items.map((item) => (
            <li key={item}>
              <Rich text={item} />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-ink-soft marker:text-brand-500">
          {block.items.map((item) => (
            <li key={item}>
              <Rich text={item} />
            </li>
          ))}
        </ul>
      );
    case "note":
      return (
        <div className="mt-4 space-y-2 rounded-2xl border-l-4 border-brand-500 bg-white/70 p-5 leading-relaxed text-ink-soft">
          {block.items.map((item) => (
            <p key={item}>
              <Rich text={item} />
            </p>
          ))}
        </div>
      );
  }
}

function Anchor({ id }: { id: string }) {
  return (
    <a
      href={`#${id}`}
      aria-label="Link to this section"
      className="ml-2 align-middle text-base text-brand-500 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 max-lg:opacity-40"
    >
      #
    </a>
  );
}

function Section({ section, id }: { section: LegalSection; id: string }) {
  if (section.heading === DETAILS_HEADING) {
    return (
      <section id={id} aria-labelledby={`${id}-title`} className="mt-6 rounded-2xl bg-white/70 p-4 text-sm leading-relaxed text-ink-soft ring-1 ring-line sm:p-5">
        <h2 id={`${id}-title`} className="text-xs font-bold tracking-widest text-muted uppercase">
          {section.heading}
        </h2>
        {section.blocks.map((block, i) => (
          <Block key={i} block={block} compact />
        ))}
      </section>
    );
  }

  const part = parsePart(section.heading);
  if (part) {
    return (
      <section id={id} className="mt-16 border-t-2 border-ink pt-8">
        <h2 className="group">
          <span className="block text-sm font-bold tracking-widest text-brand-500 uppercase">{part.label}</span>
          <span className="mt-1 block text-2xl font-bold tracking-tight sm:text-3xl">
            {part.title}
            <Anchor id={id} />
          </span>
        </h2>
        {section.blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </section>
    );
  }

  return (
    <section id={id} className="mt-10">
      <h2 className="group text-xl font-bold tracking-tight">
        {section.heading}
        <Anchor id={id} />
      </h2>
      {section.blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </section>
  );
}

function Dates({ doc }: { doc: LegalDocument }) {
  const effective = formatDate(doc.effectiveAt);
  const updated = formatDate(doc.publishedAt);
  return (
    <p className="mt-3 flex flex-wrap gap-x-2 text-muted">
      <span className="whitespace-nowrap">Effective {effective}</span>
      {updated !== effective && (
        <>
          <span aria-hidden="true" className="max-sm:hidden">
            ·
          </span>
          <span className="whitespace-nowrap">Last updated {updated}</span>
        </>
      )}
    </p>
  );
}

function Upcoming({ upcoming }: { upcoming: LegalDocument["upcoming"] }) {
  if (!upcoming) return null;
  return (
    <div className="mt-6 rounded-2xl border-l-4 border-brand-500 bg-brand-50 p-5 leading-relaxed text-ink-soft">
      <p>
        <strong className="font-semibold text-ink">An updated version takes effect on {formatDate(upcoming.effectiveAt)}.</strong>
      </p>
      {upcoming.summary && <p className="mt-2">{upcoming.summary}</p>}
    </div>
  );
}

function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading" className="animate-pulse">
      <div className="h-9 w-2/3 rounded-xl bg-line" />
      <div className="mt-4 h-4 w-1/2 rounded bg-line" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="mt-10 space-y-3">
          <div className="h-6 w-1/3 rounded bg-line" />
          <div className="h-4 w-full rounded bg-line" />
          <div className="h-4 w-11/12 rounded bg-line" />
          <div className="h-4 w-4/5 rounded bg-line" />
        </div>
      ))}
    </div>
  );
}

function LoadError({ title, message, onRetry }: { title: string; message: string; onRetry: () => void }) {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-4 leading-relaxed text-ink-soft">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 rounded-2xl bg-ink px-6 py-4 font-bold text-white hover:bg-ink-soft"
      >
        Try again
      </button>
    </>
  );
}

function Document({ doc }: { doc: LegalDocument }) {
  const ids = useMemo(() => headingIds(doc.sections.map((section) => section.heading)), [doc.sections]);
  return (
    <>
      <h1 tabIndex={-1} className="text-3xl font-bold tracking-tight outline-none sm:text-4xl">
        {doc.title}
      </h1>
      <Dates doc={doc} />
      <Upcoming upcoming={doc.upcoming} />
      {doc.sections.map((section, i) => (
        <Section key={ids[i]} section={section} id={ids[i]} />
      ))}
    </>
  );
}

export default function LegalPage({ slug }: { slug: LegalSlug }) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{ key: string; doc: LegalDocument | null; error: string | null } | null>(null);
  const prerendered = useMemo(() => readPrerendered(slug), [slug]);

  const key = `${slug}:${attempt}`;
  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    api
      .get<LegalDocument>(`/legal/${slug}`, { signal: controller.signal })
      .then((data) => setResult({ key, doc: data, error: null }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setResult({
          key,
          doc: null,
          error:
            err instanceof ApiError && err.status !== 404
              ? err.message
              : `We could not load the ${FALLBACK_TITLES[slug]} right now. Please try again in a moment.`,
        });
      });
    return () => controller.abort();
  }, [slug, key]);

  const current = result?.key === key ? result : null;
  const doc = current?.doc ?? prerendered;
  const error = doc ? null : (current?.error ?? null);
  const ready = doc !== null;

  const title = doc?.title ?? FALLBACK_TITLES[slug];

  useEffect(() => {
    document.title = `${title} — SilenDot`;
  }, [title]);

  useEffect(() => {
    if (!ready) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug, ready]);

  return (
    <>
      <SimpleHeader reading />
      <main className="mx-auto max-w-3xl px-5 pt-8 pb-16 sm:px-8 lg:pt-14">
        {doc ? (
          <Document doc={doc} />
        ) : error ? (
          <LoadError title={FALLBACK_TITLES[slug]} message={error} onRetry={retry} />
        ) : (
          <Loading />
        )}
      </main>
      <SiteFooter />
    </>
  );
}
