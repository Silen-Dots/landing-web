import { useCallback, useEffect, useState } from "react";
import { ApiError, api } from "@/shared/api";
import { SimpleHeader } from "@/shared/components/SimpleHeader";
import { SiteFooter } from "@/shared/components/SiteFooter";
import type { LegalBlock, LegalDocument, LegalSlug } from "../types";

const COMPANY = "Vyomnexara Consulting LLP";

const FALLBACK_TITLES: Record<LegalSlug, string> = {
  privacy: "Privacy Policy",
  terms: "Terms of Use",
};

const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

const formatDate = (iso: string) => DATE_FORMAT.format(new Date(iso));

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/<b>(.*?)<\/b>/g).map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-ink">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case "text":
      return (
        <p className="mt-3 leading-relaxed text-ink-soft">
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
      return (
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

function Dates({ doc }: { doc: LegalDocument }) {
  const effective = formatDate(doc.effectiveAt);
  const updated = formatDate(doc.publishedAt);
  return (
    <p className="mt-3 text-muted">
      Effective {effective}
      {updated !== effective && <> · Last updated {updated}</>}. The same text is in the app under Menu → Legal and
      policies.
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

export default function LegalPage({ slug }: { slug: LegalSlug }) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{ key: string; doc: LegalDocument | null; error: string | null } | null>(null);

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

  const isLoading = result?.key !== key;
  const doc = isLoading ? null : result.doc;
  const error = isLoading ? null : result.error;

  const title = doc?.title ?? FALLBACK_TITLES[slug];

  useEffect(() => {
    document.title = `${title} — SilenDot`;
  }, [title]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <>
      <SimpleHeader />
      <main className="mx-auto max-w-3xl px-5 pt-8 pb-16 sm:px-8 lg:pt-14">
        {isLoading ? (
          <Loading />
        ) : error || !doc ? (
          <LoadError title={FALLBACK_TITLES[slug]} message={error ?? ""} onRetry={retry} />
        ) : (
          <>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{doc.title}</h1>
            <Dates doc={doc} />
            <Upcoming upcoming={doc.upcoming} />
            {doc.sections.map((section) => (
              <section key={section.heading} className="mt-10">
                <h2 className="text-xl font-bold tracking-tight">{section.heading}</h2>
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </section>
            ))}
            <p className="mt-12 text-sm text-muted">SilenDot is a product of {COMPANY}.</p>
          </>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
