import { useEffect, useRef, useState } from "react";
import { SimpleHeader } from "@/shared/components/SimpleHeader";
import { CounterPoster } from "../components/CounterPoster";
import { downloadPoster } from "../download";
import {
  ADDRESS_PARTS,
  BUSINESS_MAX,
  FULL_ADDRESS,
  SECTIONS,
  type Section,
  keyOf,
  labelOf,
  orderedKeys,
  requestPayload,
} from "../fields";

const STEPS = [
  "Type your shop name, tick the personal or business details you need at billing, and mark any that are optional.",
  "Print the card or show it on a screen at the counter.",
  "Customers scan it in the SilenDot app while they queue. Their app picks those details and shows barcodes.",
  "Your billing scanner reads the barcodes into each box. Nobody types or reads anything out.",
];

export default function CounterQrPage() {
  const [business, setBusiness] = useState("");
  const [picked, setPicked] = useState<Set<string>>(() => new Set(["p:nm", "p:ph"]));
  const [optional, setOptional] = useState<Set<string>>(() => new Set());
  const [tab, setTab] = useState<Section>("personal");
  const [error, setError] = useState<string | null>(null);
  const posterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Counter QR code for shops — SilenDot";
  }, []);

  const asked = SECTIONS.map((section) => {
    const keys = orderedKeys(section.key, picked);
    return {
      key: section.key,
      title: section.key === "personal" ? "Your details" : "Your business",
      required: keys.filter((k) => !optional.has(k)).map(labelOf),
      optional: keys.filter((k) => optional.has(k)).map(labelOf),
    };
  }).filter((s) => s.required.length + s.optional.length > 0);
  const isReady = business.trim().length > 0 && asked.length > 0;
  const payload = isReady ? requestPayload(business, picked, optional) : null;
  const current = SECTIONS.find((s) => s.key === tab) ?? SECTIONS[0]!;

  const setNeed = (key: string, isOptional: boolean) =>
    setOptional((now) => {
      const next = new Set(now);
      if (isOptional) next.add(key);
      else next.delete(key);
      return next;
    });
  const hasFullAddress = picked.has(FULL_ADDRESS);

  const toggle = (key: string) => {
    if (picked.has(key)) setNeed(key, false);
    setPicked((now) => {
      const next = new Set(now);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
        if (key === FULL_ADDRESS) ADDRESS_PARTS.forEach((part) => next.delete(part));
      }
      return next;
    });
  };

  const download = async () => {
    const svg = posterRef.current?.querySelector("svg");
    if (!svg || !isReady) return;
    setError(null);
    try {
      await downloadPoster(svg, business, asked);
    } catch (err) {
      setError(err instanceof Error ? err.message : "The image could not be made. Try printing instead.");
    }
  };

  return (
    <>
      <div className="print:hidden">
        <SimpleHeader />
      </div>

      <main className="mx-auto grid max-w-6xl gap-12 px-5 pt-8 pb-20 sm:px-8 lg:grid-cols-[1fr_24rem] lg:gap-y-14 lg:pt-14 print:block print:max-w-none print:p-0">
        <div className="print:hidden">
          <h1 className="max-w-[20ch] text-3xl font-bold tracking-tight sm:text-4xl">
            A QR code for your counter that asks for the details you need
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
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

            <div>
              <p className="font-semibold">What do you need at billing?</p>
              <p className="mt-1 max-w-xl text-sm text-muted">
                Tick each detail, then mark it required or optional. Customers must share required details and can
                switch optional ones off. One code can ask for both.
              </p>
              <div
                role="tablist"
                aria-label="Details to ask for"
                className="mt-4 grid max-w-xl grid-cols-2 gap-1 rounded-2xl bg-paper p-1 ring-1 ring-line"
              >
                {SECTIONS.map((section) => {
                  const isOn = tab === section.key;
                  const count = orderedKeys(section.key, picked).length;
                  return (
                    <button
                      key={section.key}
                      type="button"
                      role="tab"
                      id={`tab-${section.key}`}
                      aria-selected={isOn}
                      aria-controls={`panel-${section.key}`}
                      onClick={() => setTab(section.key)}
                      className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors sm:text-base ${
                        isOn ? "bg-white text-ink shadow-sm ring-1 ring-line" : "text-muted hover:text-ink"
                      }`}
                    >
                      {section.title}
                      {count > 0 && (
                        <span
                          className={`grid min-w-6 place-items-center rounded-full px-1.5 text-xs leading-6 ${
                            isOn ? "bg-brand-500 text-white" : "bg-line text-ink"
                          }`}
                        >
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <div role="tabpanel" id={`panel-${current.key}`} aria-labelledby={`tab-${current.key}`}>
                <p className="mt-3 max-w-xl text-sm text-muted">{current.hint}</p>
                <div className="mt-4 flex max-w-xl flex-col gap-5">
                  {current.groups.map((group) => (
                    <fieldset key={group.title}>
                      <legend className="mb-2 text-xs font-bold tracking-wide text-muted uppercase">{group.title}</legend>
                      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
                        {group.fields.map((field) => {
                          const key = keyOf(current.key, field.code);
                          const isCovered = hasFullAddress && ADDRESS_PARTS.has(key);
                          const isOn = picked.has(key);
                          return (
                            <li
                              key={key}
                              className={`flex min-h-14 items-center gap-3 pr-3 transition-colors ${isOn ? "bg-brand-50/60" : ""}`}
                            >
                              <label
                                className={`flex flex-1 items-center gap-3 self-stretch py-3 pl-4 font-medium has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-brand-500 ${
                                  isCovered ? "cursor-not-allowed text-muted/60" : "cursor-pointer"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  className="sr-only"
                                  checked={isOn}
                                  disabled={isCovered}
                                  onChange={() => toggle(key)}
                                />
                                <span
                                  aria-hidden="true"
                                  className={`grid size-5 shrink-0 place-items-center rounded-md border-2 transition-colors ${
                                    isOn ? "border-brand-500 bg-brand-500 text-white" : "border-line bg-white"
                                  }`}
                                >
                                  {isOn && (
                                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2.5}>
                                      <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  )}
                                </span>
                                {field.label}
                              </label>
                              {isOn && (
                                <NeedSwitch
                                  code={key}
                                  label={field.label}
                                  isOptional={optional.has(key)}
                                  onChange={(value) => setNeed(key, value)}
                                />
                              )}
                              {isCovered && <span className="text-xs text-muted">In full address</span>}
                            </li>
                          );
                        })}
                      </ul>
                    </fieldset>
                  ))}
                </div>
              </div>
            </div>
          </form>

        </div>

        <aside className="lg:sticky lg:top-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start print:static">
          <CounterPoster ref={posterRef} business={business} asked={asked} payload={payload} />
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
            Customers see exactly what you ask for, and which details are optional, then tap once to show the barcodes.
            Aadhaar, passport, driving licence and bank details can’t be requested with this code.
          </p>
        </section>
      </main>
    </>
  );
}

function NeedSwitch({
  code,
  label,
  isOptional,
  onChange,
}: {
  code: string;
  label: string;
  isOptional: boolean;
  onChange: (isOptional: boolean) => void;
}) {
  return (
    <span role="radiogroup" aria-label={`${label} is`} className="inline-flex shrink-0 rounded-full bg-paper p-0.5 ring-1 ring-line">
      {[
        { value: false, text: "Required" },
        { value: true, text: "Optional" },
      ].map((option) => {
        const isOn = isOptional === option.value;
        return (
          <label
            key={option.text}
            className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-1 has-focus-visible:outline-brand-500 sm:px-3 sm:text-sm ${
              isOn ? (option.value ? "bg-white text-ink shadow-sm ring-1 ring-line" : "bg-ink text-white") : "text-muted hover:text-ink"
            }`}
          >
            <input
              type="radio"
              name={`need-${code.replace(":", "-")}`}
              className="sr-only"
              checked={isOn}
              onChange={() => onChange(option.value)}
            />
            {option.text}
          </label>
        );
      })}
    </span>
  );
}
