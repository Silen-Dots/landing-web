import { useEffect } from "react";
import { SimpleHeader } from "@/shared/components/SimpleHeader";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { UPDATED, type LegalDocument } from "../content";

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
        <p className="mt-3 text-muted">Last updated {UPDATED}. The same text is in the app under Menu → Legal and policies.</p>
        {doc.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-xl font-bold tracking-tight">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <p className="mt-12 text-sm text-muted">SilenDot is a product of Vyomnexara Consulting LLP.</p>
      </main>
      <SiteFooter />
    </>
  );
}
