import { Check, ScanBarcode, ScanLine } from "lucide-react";
import { HeroPhone, HeroTap, type HeroShot } from "./HeroPhone";
import { HeroSteps } from "./HeroSteps";
import { onScreen } from "./screenCoords";
import { useStepper } from "./useStepper";

const STEPS = ["Open your barcode", "Cashier scans it", "Added to your bill"];
const DURATIONS = [2600, 2400, 3400];
const SCREENS = ["app-home", "app-barcode-contact"];
const SHOTS: HeroShot[] = [
  { base: "app-home", next: "app-barcode-contact", at: 1300 },
  { base: "app-barcode-contact" },
  { base: "app-barcode-contact" },
];

export function HeroBarcodeCard() {
  const { step, go, still, run } = useStepper(DURATIONS);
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

      <div
        role="img"
        aria-label="SilenDot opens Billing Counter and shows a barcode for Primary contact, the shop scanner reads it, and the phone number appears on the bill"
        className="relative mt-6 bg-paper ring-1 ring-line flex flex-1 items-center justify-between gap-1 rounded-2xl px-3 py-5 sm:px-5 lg:mt-4 lg:py-3"
      >
        <div className="flex shrink-0 flex-col items-center gap-3">
          <HeroPhone screens={SCREENS} shot={SHOTS[step]} play={`${step}-${run}`} focused={step === 0}>
            {step === 0 && <HeroTap x={350} y={890} at={900} />}
            {step === 1 && <span className="hero-scan" style={onScreen(110, 1180, 1000, 340)} />}
            {step === 2 && <span className="hero-beep demo-ring" style={onScreen(52, 1144, 1116, 418)} />}
          </HeroPhone>
          <span className="text-[0.65rem] font-semibold text-muted">You</span>
        </div>

        <div className="relative flex min-w-0 flex-1 flex-col items-center justify-center self-stretch">
          <span
            aria-hidden="true"
            className={`scan-beam ${scanning ? "on" : ""}`}
          />
          <div
            className={`relative z-10 grid size-10 place-items-center rounded-2xl ring-1 transition duration-500 min-[400px]:size-12 sm:size-14 ${
              scanning
                ? "bg-ink text-[#ff5a5a] ring-[#ff5a5a]/50"
                : "bg-surface text-muted ring-line"
            }`}
          >
            <ScanLine className="size-6" aria-hidden="true" />
          </div>
          <span className="mt-2 text-center text-[0.65rem] leading-tight font-semibold text-muted max-[359px]:hidden">
            Shop scanner
          </span>
          <span
            aria-hidden="true"
            className={`flow-dots mt-3 transition duration-500 ${billed ? "opacity-100" : "opacity-0"}`}
          />
        </div>

        <div
          className={`receipt w-24 shrink-0 transition duration-700 max-[359px]:w-21 min-[400px]:w-26 sm:w-32 ${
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
                  <span className="text-ink tabular-nums">90000 10101</span>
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
    </article>
  );
}
