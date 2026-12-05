import { useEffect } from "react";
import { SimpleHeader } from "@/shared/components/SimpleHeader";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { COMPANY, EFFECTIVE, UPDATED, type LegalBlock, type LegalDocument } from "../content";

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

export default function LegalPage({ document: doc }: { document: LegalDocument }) {
  useEffect(() => {
    document.title = `${doc.title} — SilenDot`;
    window.scrollTo(0, 0);
  }, [doc]);

  return (
    <>
      <SimpleHeader />
      <main className="mx-auto max-w-3xl px-5 pt-8 pb-16 sm:px-8 lg:pt-14">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{doc.title}</h1>
        <p className="mt-3 text-muted">
          Effective {EFFECTIVE} · Last updated {UPDATED}. The same text is in the app under Menu → Legal and policies.
        </p>
        {doc.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-xl font-bold tracking-tight">{section.heading}</h2>
            {section.blocks.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </section>
        ))}
        <p className="mt-12 text-sm text-muted">SilenDot is a product of {COMPANY}.</p>
      </main>
      <SiteFooter />
    </>
  );
}
