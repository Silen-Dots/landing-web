import { forwardRef } from "react";
import { DotQr } from "@/shared/components/DotQr";

/**
 * The card a shop prints and stands at the counter: its name, the code, and
 * which details the code asks for, so customers know before they scan.
 */
export const CounterPoster = forwardRef<
  HTMLDivElement,
  { business: string; labels: string[]; payload: string | null }
>(function CounterPoster({ business, labels, payload }, ref) {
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
            label={`SilenDot code for ${business.trim()}, asking for ${labels.join(", ")}`}
            className="mx-auto w-full max-w-64"
          />
        ) : (
          <div className="mx-auto grid aspect-square w-full max-w-64 place-items-center rounded-2xl border-2 border-dashed border-line p-6 text-center text-sm text-muted">
            Type your shop name and pick at least one detail to make the code.
          </div>
        )}
        <p className="mt-4 text-center text-sm font-semibold">You’ll be asked for</p>
        <p className="mt-1 text-center text-sm text-muted">{labels.length ? labels.join(", ") : "Nothing yet"}</p>
      </div>
    </div>
  );
});
