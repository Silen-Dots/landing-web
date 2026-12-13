import { Lock, QrCode } from "lucide-react";
import { HeroPhone, HeroTap, type HeroShot } from "./HeroPhone";
import { HeroSteps } from "./HeroSteps";
import { onScreen } from "./screenCoords";
import { useStepper } from "./useStepper";

const STEPS = ["Show your QR code", "They scan it", "You approve, it’s sent"];
const DURATIONS = [2800, 2600, 4600];
const ASHA = ["app-qr-hidden", "app-qr-live", "hero-live-request"];
const ASHA_SHOTS: HeroShot[] = [
  { base: "app-qr-hidden", next: "app-qr-live", at: 1300 },
  { base: "app-qr-live" },
  { base: "hero-live-request" },
];
const RAVI = ["hero-scan-camera", "hero-scan-qr", "hero-live-waiting", "hero-scan-result"];
const RAVI_SHOTS: HeroShot[] = [
  { base: "hero-scan-camera" },
  { base: "hero-scan-camera", next: "hero-scan-qr", at: 300 },
  { base: "hero-live-waiting", next: "hero-scan-result", at: 2300 },
];
const WINDOW = { x: 290, y: 1085, w: 640, h: 640 };

export function HeroQrCard() {
  const { step, go, still, run } = useStepper(DURATIONS);
  const scanning = step === 1;
  const approving = step === 2;

  return (
    <article className="relative flex h-full flex-col rounded-3xl bg-surface p-5 ring-1 ring-line sm:p-7 lg:p-6 short:p-5">
      <div className="flex items-center gap-2">
        <span className="grid place-items-center text-brand-500">
          <QrCode className="size-5" aria-hidden="true" />
        </span>
        <span className="text-sm font-bold text-brand-500">Identity Hub</span>
      </div>

      <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:mt-3 lg:text-2xl">
        Meet someone? Let them scan.
      </h2>

      <div
        role="img"
        aria-label="You tap Show QR code, Ravi scans it with SilenDot, you tap 47, the number on Ravi’s screen, and your name, contact and email arrive on his phone"
        className="relative mt-6 bg-paper ring-1 ring-line flex flex-1 items-center justify-between gap-1 rounded-2xl px-3 py-5 sm:px-5 lg:mt-4 lg:py-3"
      >
        <div className="flex shrink-0 flex-col items-center gap-3">
          <HeroPhone screens={ASHA} shot={ASHA_SHOTS[step]} play={`${step}-${run}`} focused={step !== 1}>
            {step === 0 && <HeroTap x={610} y={2587} at={900} />}
            {step === 2 && <HeroTap x={609} y={1376} at={1300} />}
          </HeroPhone>
          <span className="text-[0.65rem] font-semibold text-muted">You</span>
        </div>

        <div className="relative flex min-w-0 flex-1 flex-col items-center justify-center self-stretch">
          {scanning && <span aria-hidden="true" className="cam-beam" />}
          {approving && (
            <span
              aria-hidden="true"
              className="packet grid size-9 place-items-center rounded-full bg-brand-500 text-white shadow-lg shadow-brand-500/40"
            >
              <Lock className="size-4" />
            </span>
          )}
        </div>

        <div className="flex shrink-0 flex-col items-center gap-3">
          <HeroPhone screens={RAVI} shot={RAVI_SHOTS[step]} play={`${step}-${run}`} focused={step === 1}>
            {step === 1 && <span className="hero-sweep" style={onScreen(WINDOW.x, WINDOW.y, WINDOW.w, WINDOW.h)} />}
          </HeroPhone>
          <span className="text-[0.65rem] font-semibold text-muted">Ravi</span>
        </div>
      </div>

      <div className="mt-4 lg:mt-3">
        <HeroSteps
          steps={STEPS}
          active={step}
          onPick={go}
          label="How Identity Hub sharing works"
          duration={still ? undefined : DURATIONS[step]}
        />
      </div>
    </article>
  );
}
