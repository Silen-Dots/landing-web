import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Wordmark } from "@/shared/components/BrandMark";
import { CounterPoster } from "../components/CounterPoster";
import { downloadPoster } from "../download";
import {
  ADDRESS_PARTS,
  BUSINESS_MAX,
  FIELD_GROUPS,
  FULL_ADDRESS,
  labelOf,
  orderedCodes,
  requestPayload,
} from "../fields";

const STEPS = [
  "Type your shop name and tick the details you need at billing.",
  "Print the card or show it on a screen at the counter.",
  "Customers scan it in the SilenDot app while they queue. Their app picks those details and shows barcodes.",
  "Your billing scanner reads the barcodes into each box. Nobody types or reads anything out.",
];

export default function CounterQrPage() {
  const [business, setBusiness] = useState("");
  const [picked, setPicked] = useState<Set<string>>(() => new Set(["nm", "ph"]));
  const [error, setError] = useState<string | null>(null);
  const posterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Counter QR code for shops — SilenDot";
  }, []);

  const codes = orderedCodes(picked);
  const labels = codes.map(labelOf);
  const isReady = business.trim().length > 0 && codes.length > 0;
  const payload = isReady ? requestPayload(business, codes) : null;
  const hasFullAddress = picked.has(FULL_ADDRESS);

  const toggle = (code: string) =>
    setPicked((current) => {
      const next = new Set(current);
      if (next.has(code)) {
        next.delete(code);
      } else {
        next.add(code);
        // The full address already carries every line, so the parts would
        // only repeat it.
        if (code === FULL_ADDRESS) ADDRESS_PARTS.forEach((part) => next.delete(part));
      }
      return next;
    });

  const download = async () => {
    const svg = posterRef.current?.querySelector("svg");
    if (!svg || !isReady) return;
    setError(null);
    try {
      await downloadPoster(svg, business, labels);
    } catch (err) {
      setError(err instanceof Error ? err.message : "The image could not be made. Try printing instead.");
    }
  };

  return (
    <>
      <div className="print:hidden">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <Link to="/" aria-label="SilenDot home">
            <Wordmark height={32} />
          </Link>
          <a href="/#get" className="rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-white hover:bg-ink-soft">
            Get the app
          </a>
        </header>
      </div>

      <main className="mx-auto grid max-w-6xl gap-12 px-5 pt-8 pb-20 sm:px-8 lg:grid-cols-[1fr_24rem] lg:gap-y-14 lg:pt-14">
        <div className="print:hidden">
          <h1 className="max-w-[20ch] text-3xl font-bold tracking-tight sm:text-4xl">
            A QR code for your counter that asks for the details you need
          </h1>
          <p className="mt-4 max-w-[36rem] text-lg leading-relaxed text-muted">
            Customers scan it in the queue, and SilenDot gets the barcodes ready before they reach you. It’s free, and
            the code holds only your shop name and the list of details. Nothing is sent to us.
          </p>

          <form className="mt-10 flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="business" className="block font-semibold">
                Shop or business name
              </label>
              <input
                id="business"
                value={business}
                maxLength={BUSINESS_MAX}
                autoComplete="organization"
                placeholder="Cafe Mocha, MG Road"
                onChange={(e) => setBusiness(e.target.value)}
                className="mt-2 w-full max-w-md rounded-xl border border-line bg-surface px-4 py-3 text-lg placeholder:text-muted/60 focus:border-brand-500 focus:outline-none"
              />
              <p className="mt-1.5 text-sm text-muted">Customers see this name before they share anything.</p>
            </div>

            {FIELD_GROUPS.map((group) => (
              <fieldset key={group.title}>
                <legend className="font-semibold">{group.title}</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.fields.map((field) => {
                    const isCovered = hasFullAddress && ADDRESS_PARTS.has(field.code);
                    const isOn = picked.has(field.code);
                    return (
                      <label
                        key={field.code}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-500 ${
                          isOn
                            ? "border-brand-500 bg-brand-50 text-ink"
                            : isCovered
                              ? "cursor-not-allowed border-line text-muted/60"
                              : "border-line bg-surface text-muted hover:border-ink/30 hover:text-ink"
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={isOn}
                          disabled={isCovered}
                          onChange={() => toggle(field.code)}
                        />
                        <span
                          aria-hidden="true"
                          className={`grid size-4 place-items-center rounded-full border ${
                            isOn ? "border-brand-500 bg-brand-500" : "border-current"
                          }`}
                        >
                          {isOn && <span className="size-1.5 rounded-full bg-white" />}
                        </span>
                        {field.label}
                      </label>
                    );
                  })}
                </div>
                {group.title === "Address" && hasFullAddress && (
                  <p className="mt-2 text-sm text-muted">The full address already includes the lines, city, state and PIN.</p>
                )}
              </fieldset>
            ))}
          </form>

        </div>

        <aside className="lg:sticky lg:top-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <CounterPoster ref={posterRef} business={business} labels={labels} payload={payload} />
          <div className="mt-5 flex flex-wrap gap-3 print:hidden">
            <button
              type="button"
              onClick={() => void download()}
              disabled={!isReady}
              className="flex-1 rounded-2xl bg-ink px-5 py-3.5 font-bold text-white hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-40"
            >
              Download PNG
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              disabled={!isReady}
              className="flex-1 rounded-2xl border border-line bg-surface px-5 py-3.5 font-bold hover:border-ink/30 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Print
            </button>
          </div>
          {error && (
            <p role="alert" className="mt-3 text-sm text-red-700 print:hidden">
              {error}
            </p>
          )}
        </aside>

        <section className="max-w-xl print:hidden lg:col-start-1">
          <h2 className="text-xl font-bold">How it works at the counter</h2>
          <ol className="mt-4 flex flex-col gap-3">
            {STEPS.map((step, i) => (
              <li key={step} className="flex gap-3 leading-relaxed text-muted">
                <span className="font-display font-bold text-brand-500">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted">
            Customers see exactly what you ask for and tap once to show the barcodes. Aadhaar, PAN, passport and bank
            details can’t be requested with this code.
          </p>
        </section>
      </main>
    </>
  );
}
