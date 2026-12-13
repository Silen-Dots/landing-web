import { Check, Lock, QrCode, ShieldCheck } from "lucide-react";
import { DotQr } from "@/shared/components/DotQr";
import { HeroSteps } from "./HeroSteps";
import { useStepper } from "./useStepper";

const STEPS = ["Show your QR code", "They scan it", "You approve, it’s sent"];
const DURATIONS = [2200, 2200, 4400];
const CODE =
  "silendot://l/DemoRoomForWebsite#not-a-real-key-just-the-shape-of-one";
const CHOICES = [83, 47, 29];

export function HeroQrCard() {
  const { step, go, still } = useStepper(DURATIONS);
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
      <p className="mt-3 max-w-[44ch] leading-relaxed text-muted lg:mt-2 tiny:hidden">
        They scan your QR code with SilenDot. You approve, and only the details
        you picked are sent.
      </p>

      <div
        role="img"
        aria-label="Ravi scans your QR code, your phone asks you to tap the number shown on his screen, then your details arrive on his phone"
        className="relative mt-6 bg-paper ring-1 ring-line flex flex-1 items-center justify-between gap-1 rounded-2xl px-3 py-5 sm:px-5 lg:mt-4 lg:py-3"
      >
        <div className="flex shrink-0 flex-col items-center gap-2">
          <div
            className={`w-26 rounded-[22px] bg-[#071629] p-1.5 shadow-xl shadow-ink/15 transition duration-700 sm:w-32 ${
              step !== 1 ? "scale-105 ring-4 ring-brand-500/30" : ""
            }`}
          >
            <div className="relative flex h-46 flex-col overflow-hidden rounded-[17px] bg-white px-2 pt-3 pb-2.5 text-ink sm:h-52.5 lg:h-46 short:h-42 sm:px-2.5">
              {approving ? (
                <div key="ask" className="fill-in flex h-full flex-col">
                  <p className="text-[0.7rem] leading-tight font-bold sm:text-xs">
                    Ravi wants to connect
                  </p>
                  <p className="mt-1 text-[0.55rem] leading-snug text-muted">
                    Tap the number on Ravi’s screen
                  </p>
                  <div className="mt-2 grid gap-1">
                    {CHOICES.map((n) => (
                      <span
                        key={n}
                        className={`relative rounded-lg py-1 text-center text-xs leading-none font-bold tabular-nums short:py-0.5 ${
                          n === 47
                            ? "tap-target bg-brand-500 text-white"
                            : "bg-paper text-ink"
                        }`}
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                  <p className="sent-in mt-auto flex shrink-0 items-center justify-center gap-1 text-[0.6rem] font-bold text-brand-500">
                    <Check className="size-3" aria-hidden="true" />
                    Sent
                  </p>
                </div>
              ) : (
                <div key="qr" className="flex h-full flex-col">
                  <p className="text-[0.55rem] font-bold tracking-wide text-muted uppercase">
                    Identity Hub
                  </p>
                  <p className="mt-0.5 text-[0.7rem] font-bold sm:text-xs">
                    Basic
                  </p>
                  <DotQr
                    value={CODE}
                    label="Live QR code, for illustration only"
                    className="mx-auto mt-2.5 w-full max-w-[96px]"
                    animated={step === 0}
                  />
                  <p className="mt-auto text-center text-[0.55rem] text-muted">
                    Expires in 45s
                  </p>
                </div>
              )}
            </div>
          </div>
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

        <div className="flex shrink-0 flex-col items-center gap-2">
          <div
            className={`w-[104px] rounded-[22px] bg-[#071629] p-1.5 shadow-xl shadow-ink/15 transition duration-700 sm:w-[128px] ${
              step === 1 ? "scale-105 ring-4 ring-brand-500/30" : ""
            }`}
          >
            <div className="relative flex h-[184px] flex-col overflow-hidden rounded-[17px] bg-[#0d2240] px-2 pt-3 pb-2.5 text-white sm:h-[210px] sm:px-2.5 lg:h-46 short:h-42">
              {approving ? (
                <div key="got" className="flex h-full flex-col">
                  <p className="text-[0.55rem] font-semibold text-white/60">
                    Ask Asha to tap
                  </p>
                  <p className="number-out mt-1 text-center text-4xl font-bold tabular-nums">
                    47
                  </p>
                  <div className="received-in mt-auto rounded-xl bg-white p-2 text-ink">
                    <p className="flex items-center gap-1 text-[0.7rem] font-bold">
                      <Check
                        className="size-3 text-brand-500"
                        aria-hidden="true"
                      />
                      Asha
                    </p>
                    <p className="mt-0.5 text-[0.5rem] leading-snug text-muted">
                      Name, contact, email
                    </p>
                  </div>
                </div>
              ) : (
                <div key="cam" className="flex h-full flex-col">
                  <p className="text-[0.55rem] font-semibold text-white/60">
                    Scan a code
                  </p>
                  <div className="viewfinder relative mx-auto mt-3 grid aspect-square w-full max-w-[88px] place-items-center">
                    {scanning ? (
                      <DotQr
                        value={CODE}
                        label=""
                        className="fill-in w-[78%] opacity-90"
                      />
                    ) : (
                      <QrCode
                        className="size-8 text-white/20"
                        aria-hidden="true"
                      />
                    )}
                    {scanning && (
                      <span aria-hidden="true" className="finder-sweep" />
                    )}
                  </div>
                  <p className="mt-auto text-center text-[0.55rem] text-white/60">
                    SilenDot camera
                  </p>
                </div>
              )}
            </div>
          </div>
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

      <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted lg:mt-3 short:hidden">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="size-4 text-brand-500" aria-hidden="true" />
          Asks before sharing
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Lock className="size-4 text-brand-500" aria-hidden="true" />
          End-to-end encrypted
        </span>
      </p>
    </article>
  );
}
