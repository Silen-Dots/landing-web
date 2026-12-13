import { Check, ScanBarcode, ScanLine, WifiOff } from "lucide-react";
import { Barcode } from "./Barcode";
import { HeroSteps } from "./HeroSteps";
import { useStepper } from "./useStepper";

const STEPS = ["Open your barcode", "Cashier scans it", "Added to your bill"];
const DURATIONS = [2000, 2200, 3400];

export function HeroBarcodeCard() {
  const { step, go, still } = useStepper(DURATIONS);
  const scanning = step === 1;
  const billed = step === 2;

  return (
    <article className="relative flex h-full flex-col rounded-3xl bg-surface p-5 ring-1 ring-line sm:p-7 lg:p-6 short:p-5">
      <div className="flex items-center gap-2">
        <span className="grid place-items-center text-brand-500">
          <ScanBarcode className="size-5" aria-hidden="true" />
        </span>
        <span className="text-sm font-bold text-brand-500">
          Billing Counter
        </span>
      </div>

      <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:mt-3 lg:text-2xl">
        Show a barcode, not your number.
      </h2>
      <p className="mt-3 max-w-[44ch] leading-relaxed text-muted lg:mt-2 tiny:hidden">
        The cashier scans it and your details go straight into the bill. Nobody
        around you hears them.
      </p>

      <div
        role="img"
        aria-label="Your phone shows a barcode, the shop scanner reads it, and your phone number appears on the bill"
        className="relative mt-6 bg-paper ring-1 ring-line flex flex-1 items-center justify-between gap-1 rounded-2xl px-3 py-5 sm:px-5 lg:mt-4 lg:py-3"
      >
        <div
          className={`w-26 shrink-0 rounded-[22px] bg-[#071629] p-1.5 shadow-xl shadow-ink/15 transition duration-700 sm:w-32 ${
            step === 0 ? "scale-105 ring-4 ring-brand-500/30" : ""
          }`}
        >
          <div className="flex h-46 flex-col rounded-[17px] bg-white px-2 pt-3 pb-2.5 text-ink sm:h-52.5 lg:h-46 short:h-42 sm:px-2.5">
            <p className="text-[0.55rem] font-bold tracking-wide text-muted uppercase">
              Show at counter
            </p>
            <p className="mt-0.5 text-[0.7rem] font-bold sm:text-xs">
              Primary contact
              <span className="block text-[0.6rem] font-semibold tracking-wide text-muted sm:text-[0.65rem]">XXXXXX3210</span>
            </p>
            <div className="relative mt-4">
              <Barcode
                key={step === 0 ? "in" : "kept"}
                text="hero-primary-phone"
                className="h-14 sm:h-16"
                animated={step === 0}
              />
              {scanning && <span aria-hidden="true" className="hero-laser" />}
            </div>
            <p className="mt-auto text-center text-[0.55rem] text-muted">
              1 of 4
            </p>
          </div>
        </div>

        <div className="relative flex min-w-0 flex-1 flex-col items-center justify-center self-stretch">
          <span
            aria-hidden="true"
            className={`scan-beam ${scanning ? "on" : ""}`}
          />
          <div
            className={`relative z-10 grid size-12 place-items-center rounded-2xl ring-1 transition duration-500 sm:size-14 ${
              scanning
                ? "bg-ink text-[#ff5a5a] ring-[#ff5a5a]/50"
                : "bg-surface text-muted ring-line"
            }`}
          >
            <ScanLine className="size-6" aria-hidden="true" />
          </div>
          <span className="mt-2 text-[0.65rem] font-semibold text-muted">
            Shop scanner
          </span>
          <span
            aria-hidden="true"
            className={`flow-dots mt-3 transition duration-500 ${billed ? "opacity-100" : "opacity-0"}`}
          />
        </div>

        <div
          className={`receipt w-26 shrink-0 transition duration-700 sm:w-32 ${
            billed ? "scale-105" : ""
          }`}
        >
          <div className="flex h-46 flex-col bg-white px-2.5 pt-3 pb-5 text-[0.6rem] text-ink sm:h-52.5 lg:h-46 short:h-42 sm:px-3">
            <p className="text-[0.7rem] font-bold sm:text-xs">Fresh Mart</p>
            <p className="text-muted">Bill 1042</p>
            <div className="mt-2 space-y-1.5" aria-hidden="true">
              <span className="block h-1.5 w-[85%] rounded bg-line" />
              <span className="block h-1.5 w-[65%] rounded bg-line" />
              <span className="block h-1.5 w-[75%] rounded bg-line" />
            </div>
            <div className="mt-auto border-t border-dashed border-line pt-2">
              <p className="text-[0.5rem] font-bold tracking-wide text-muted uppercase">
                Customer phone
              </p>
              {billed ? (
                <p
                  key="filled"
                  className="fill-in mt-1 flex items-center gap-1 font-bold text-brand-500"
                >
                  <Check className="size-3 shrink-0" aria-hidden="true" />
                  <span className="text-ink tabular-nums">98765 43210</span>
                </p>
              ) : (
                <span
                  aria-hidden="true"
                  className="mt-1.5 block h-2 w-[80%] rounded bg-line"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 lg:mt-3">
        <HeroSteps
          steps={STEPS}
          active={step}
          onPick={go}
          label="How the Billing Counter works"
          duration={still ? undefined : DURATIONS[step]}
        />
      </div>

      <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted lg:mt-3 short:hidden">
        <span className="inline-flex items-center gap-1.5">
          <WifiOff className="size-4 text-brand-500" aria-hidden="true" />
          Works with no internet
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ScanLine className="size-4 text-brand-500" aria-hidden="true" />
          Any shop scanner
        </span>
      </p>
    </article>
  );
}
