import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { SimpleHeader } from "@/shared/components/SimpleHeader";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { StoreLinks } from "@/shared/components/StoreLinks";
import { IS_RELEASED } from "@/shared/config/stores";
import { displayCode, normalizeCode } from "../code";

const STEPS = [
  "Open SilenDot and tap the green scan button in the middle.",
  "Scan the shop’s code again. You’ll see the shop’s name and the details it asks for.",
  "Tap Show barcode and let the cashier scan it. Nothing is said out loud.",
];

export default function BusinessLinkPage() {
  const { code: raw = "" } = useParams();
  const code = normalizeCode(raw);

  useEffect(() => {
    document.title = "Scan this shop’s code in SilenDot";
  }, []);

  return (
    <>
      <SimpleHeader />
      <main className="mx-auto max-w-3xl px-5 pt-8 pb-16 sm:px-8 lg:pt-14">
        {code ? (
          <>
            <p className="inline-block rounded-full bg-brand-50 px-3 py-1 font-display text-sm font-bold tracking-wider text-brand-500">
              {displayCode(code)}
            </p>
            <h1 className="mt-5 max-w-[20ch] text-3xl font-bold tracking-tight sm:text-4xl">
              This shop takes your details with SilenDot.
            </h1>
            <p className="mt-4 max-w-[36rem] text-lg leading-relaxed text-muted">
              Your phone’s camera opened this page. Scan the code inside the SilenDot app instead, and your details
              go to the counter as barcodes, without saying your number out loud.
            </p>
            <ol className="mt-10 flex flex-col gap-4">
              {STEPS.map((step, i) => (
                <li key={step} className="flex gap-4 text-lg leading-relaxed">
                  <span className="font-display font-bold text-brand-500">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <div className="mt-12 rounded-2xl border border-line bg-surface p-6">
              <p className="text-lg font-bold">{IS_RELEASED ? "Don’t have SilenDot yet?" : "SilenDot is on its way."}</p>
              <p className="mt-1 text-muted">Free, no account, and your details stay encrypted on your phone.</p>
              <StoreLinks className="mt-4" />
            </div>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">This isn’t a valid shop code.</h1>
            <p className="mt-4 text-lg text-muted">Check the link, or scan the shop’s code again in the SilenDot app.</p>
          </>
        )}
        <Link to="/" className="mt-10 inline-block font-semibold text-brand-500 hover:text-ink">
          What is SilenDot?
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
