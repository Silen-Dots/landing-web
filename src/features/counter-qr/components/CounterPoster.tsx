import { forwardRef } from "react";
import { DotQr } from "@/shared/components/DotQr";

export interface AskedSection {
  key: string;
  title: string;
  required: string[];
  optional: string[];
}

/**
 * The card a shop prints and stands at the counter: its name, the code, and
 * which details the code asks for, so customers know before they scan.
 */
export const CounterPoster = forwardRef<
  HTMLDivElement,
  { business: string; asked: AskedSection[]; payload: string | null }
>(function CounterPoster({ business, asked, payload }, ref) {
  const withTitles = asked.some((s) => s.key === "business");
  const spoken = asked.flatMap((s) => [
    ...s.required.map((label) => (withTitles ? `${s.title}: ${label}` : label)),
    ...s.optional.map((label) => `${withTitles ? `${s.title}: ` : ""}${label} (optional)`),
  ]);
  return (
    <div
      ref={ref}
      id="counter-poster"
      className="rounded-pass bg-ink p-2 shadow-[0_24px_60px_-28px_rgba(11,37,69,0.55)]"
    >
      <div className="px-5 pt-4 pb-5">
        <p className="font-display text-2xl leading-tight font-bold wrap-break-word text-white">
          {business.trim() || "Your shop name"}
        </p>
        <p className="mt-1 text-sm text-on-ink-muted">Scan with the SilenDot app to share your details</p>
      </div>
      <div className="rounded-[22px] bg-white p-5">
        {payload ? (
          <DotQr
            sturdy
            value={payload}
            label={`SilenDot code for ${business.trim()}, asking for ${spoken.join(", ")}`}
            className="mx-auto w-full max-w-64"
          />
        ) : (
          <div className="mx-auto grid aspect-square w-full max-w-64 place-items-center rounded-2xl border-2 border-dashed border-line p-6 text-center text-sm text-muted">
            Type your shop name and pick at least one detail to make the code.
          </div>
        )}
        <p className="mt-4 text-center text-sm font-semibold">You’ll be asked for</p>
        {asked.length === 0 && <p className="mt-1 text-center text-sm text-muted">Nothing yet</p>}
        {asked.map((section) => (
          <div key={section.key} className="mt-1 text-center text-sm text-muted">
            {withTitles && <p className="mt-2 text-xs font-bold tracking-wide text-ink uppercase">{section.title}</p>}
            {section.required.length > 0 && <p>{section.required.join(", ")}</p>}
            {section.optional.length > 0 && (
              <p>
                <span className="font-semibold text-ink">Optional:</span> {section.optional.join(", ")}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
});
