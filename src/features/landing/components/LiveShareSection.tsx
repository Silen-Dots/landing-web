import { useEffect, useRef, useState } from "react";
import { usePlayWhenVisible } from "@/shared/motion";
import { DotQr } from "@/shared/components/DotQr";
import { reveal } from "@/shared/motion";

/** What a Live code holds: a room and a key, never the details themselves. */
const LIVE_CODE = "silendot://l/Demo0Room0For0Website0#not-a-real-key-just-the-shape-of-one";
const CODE = 47;
const CHOICES = [83, CODE, 29];

const PRESETS = [
  { name: "Basic", body: "Name, contact number, email" },
  { name: "Social", body: "Name, Instagram, X, Facebook and more" },
  { name: "Work", body: "Name, designation, company, work email, LinkedIn, GitHub" },
];
const FLY_MS = 950;

type Step = "idle" | "asking" | "sending" | "received" | "denied" | "wrong";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Live share, played by the reader: Ravi scans, Asha's phone asks first,
 * and the details only move when she taps the number on his screen. All motion here answers a
 * click.
 */
export function LiveShareSection() {
  const [step, setStep] = useState<Step>("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const pick = (number: number) => {
    if (number !== CODE) return setStep("wrong");
    if (prefersReducedMotion()) return setStep("received");
    setStep("sending");
    timer.current = window.setTimeout(() => setStep("received"), FLY_MS);
  };

  return (
    <section id="live" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 {...reveal(0, "title")} className="max-w-[15ch] text-3xl font-bold tracking-tight sm:text-4xl">
            Meeting someone? Let them ask, and you decide.
          </h2>
          <p {...reveal(1)} className="max-w-136 text-lg leading-relaxed text-muted">
            Identity Hub shows a live QR code that holds nothing. When someone scans it with SilenDot, your phone
            asks first. To share, you tap the number on their screen. Only what you picked is sent, encrypted from your phone to theirs. Try it.
          </p>
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-3" aria-label="What a live code can share">
          {PRESETS.map((preset, i) => (
            <li key={preset.name} {...reveal(i + 1, "zoom")}>
              <div className="card-hover h-full rounded-2xl bg-paper px-5 py-4 ring-1 ring-line">
              <p className="font-bold">{preset.name}</p>
              <p className="mt-1 text-sm text-muted">{preset.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">Tap more than one to share them together, or pick Custom to choose each detail.</p>

        <div {...reveal(0, "zoom")} className="mt-14 grid items-center gap-6 lg:grid-cols-[1fr_7rem_1fr] lg:gap-4">
          {/* Asha: the one sharing. */}
          <Phone owner="Asha’s phone">
            <div className="relative">
              <div className="rounded-[22px] bg-ink p-2">
                <p className="px-3 pt-2 pb-3 text-sm text-on-ink-muted">
                  <span className="block text-base font-bold text-white">Asha</span>
                  Basic · Full name, Primary phone
                </p>
                <div className="rounded-2xl bg-white p-4">
                  {step === "received" || step === "sending" ? (
                    <Status tone="ok" text="Shared, encrypted end to end." />
                  ) : step === "denied" ? (
                    <Status tone="muted" text="You didn’t share anything." />
                  ) : step === "wrong" ? (
                    <Status tone="muted" text="That wasn’t the number on their screen, so nothing was shared." />
                  ) : (
                    <>
                      <DotQr value={LIVE_CODE} label="A Live code, holding no details" className="mx-auto w-full max-w-44" />
                      <Countdown />
                    </>
                  )}
                </div>
              </div>

              {step === "asking" && (
                <div
                  role="dialog"
                  aria-label="Ravi wants your details"
                  className="absolute inset-x-2 top-1/2 -translate-y-1/2 rounded-3xl bg-white p-5 shadow-[0_24px_60px_-20px_rgba(11,37,69,0.55)] ring-1 ring-line motion-safe:animate-[say-pop_.35s_cubic-bezier(.34,1.56,.64,1)]"
                >
                  <p className="font-display text-lg font-bold">Ravi wants your details</p>
                  <p className="mt-1 text-sm text-muted">To share, tap the number on their screen.</p>
                  <div className="my-3 grid grid-cols-3 gap-2">
                    {CHOICES.map((number) => (
                      <button
                        key={number}
                        type="button"
                        onClick={() => pick(number)}
                        aria-label={`Code ${number}`}
                        className="rounded-xl py-2.5 font-display text-2xl font-bold tracking-[0.15em] text-brand-500 ring-[1.5px] ring-line hover:bg-brand-50 hover:ring-brand-500"
                      >
                        {number}
                      </button>
                    ))}
                  </div>
                  <p className="text-sm">They’ll get: Full name, Primary phone.</p>
                  <button
                    type="button"
                    onClick={() => setStep("denied")}
                    className="mt-4 w-full rounded-xl px-3 py-2.5 text-sm font-semibold text-muted ring-1 ring-line hover:text-ink"
                  >
                    Don’t share
                  </button>
                </div>
              )}
            </div>
          </Phone>

          {/* The relay between them: it carries a sealed packet it can't open. */}
          <div
            className="relative mx-auto flex h-14 w-full max-w-xs items-center justify-center [--fx:0px] [--fy:1rem] lg:h-auto lg:w-28 lg:[--fx:7rem] lg:[--fy:0px]"
            aria-hidden="true"
          >
            <div className="h-full w-px border-l-2 border-dashed border-line lg:h-px lg:w-full lg:border-t-2 lg:border-l-0" />
            {step === "sending" && (
              <span
                className="absolute top-0 left-1/2 -ml-5 flex size-10 items-center justify-center rounded-full bg-mint text-ink shadow-lg lg:top-1/2 lg:left-0 lg:-mt-5 lg:ml-0"
                style={{ animation: `packet-fly ${FLY_MS}ms cubic-bezier(.4,0,.2,1) both` }}
              >
                <LockIcon />
              </span>
            )}
          </div>

          {/* Ravi: the one asking. */}
          <Phone owner="Ravi’s phone">
            <div className="flex min-h-72 flex-col justify-center rounded-[22px] bg-paper p-5 text-center">
              {step === "idle" && (
                <>
                  <div className="mx-auto size-28 rounded-2xl border-4 border-dashed border-ink/25" />
                  <p className="mt-4 text-sm text-muted">Point the camera at Asha’s code</p>
                  <button
                    type="button"
                    onClick={() => setStep("asking")}
                    className="lift mx-auto mt-4 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-ink"
                  >
                    Scan Asha’s code
                  </button>
                </>
              )}
              {step === "asking" && (
                <>
                  <p className="text-sm text-muted">Asking Asha. She taps this number on her phone:</p>
                  <p className="my-3 font-display text-5xl font-bold tracking-[0.2em] text-brand-500">{CODE}</p>
                  <p className="text-sm text-muted">Nothing arrives until she taps it.</p>
                </>
              )}
              {step === "sending" && <p className="text-sm text-muted">Receiving…</p>}
              {step === "received" && (
                <dl className="text-left">
                  <p className="mb-4 text-center text-sm font-semibold text-brand-500">Asha shared 2 details</p>
                  <Detail label="Full name" value="Asha Rao" />
                  <Detail label="Primary phone" value="98765 43210" />
                </dl>
              )}
              {(step === "denied" || step === "wrong") && <p className="text-sm text-muted">Asha didn’t share anything.</p>}
            </div>
          </Phone>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          {(step === "received" || step === "denied" || step === "wrong") && (
            <button
              type="button"
              onClick={() => setStep("idle")}
              className="rounded-full px-4 py-2 text-sm font-semibold text-muted ring-1 ring-line hover:text-ink"
            >
              Try again
            </button>
          )}
          <p className="max-w-160 text-sm text-muted">
            The two-digit number proves it’s the phone in front of you, and each code expires after 45 seconds, so a
            photo of it is useless. Both phones need the internet. SilenDot’s relay passes the sealed message
            along. It can’t read it, and it keeps nothing.
          </p>
        </div>
      </div>
    </section>
  );
}

const LIFETIME = 45;

function Countdown() {
  const ref = usePlayWhenVisible<HTMLParagraphElement>();
  const [left, setLeft] = useState(LIFETIME);
  useEffect(() => {
    const id = window.setInterval(() => {
      if (!ref.current?.hasAttribute("data-playing")) return;
      setLeft((s) => (s <= 1 ? LIFETIME : s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [ref]);
  return (
    <p ref={ref} className="mt-3 text-center text-xs font-semibold text-muted">
      <span className="sr-only">Live codes expire after 45 seconds. </span>
      <span aria-hidden="true">
        Expires in 0:{String(left).padStart(2, "0")}
      </span>
      <span aria-hidden="true" className="mx-auto mt-1.5 block h-1 w-28 overflow-hidden rounded-full bg-line">
        <span
          className="block h-full rounded-full bg-brand-500 transition-[width] duration-1000 ease-linear"
          style={{ width: `${(left / LIFETIME) * 100}%` }}
        />
      </span>
    </p>
  );
}

function Phone({ owner, children }: { owner: string; children: React.ReactNode }) {
  return (
    <figure className="mx-auto w-full max-w-xs">
      <div className="rounded-[36px] bg-white p-3 shadow-[0_30px_70px_-35px_rgba(11,37,69,0.45)] ring-1 ring-line">
        {children}
      </div>
      <figcaption className="mt-3 text-center text-sm font-semibold text-muted">{owner}</figcaption>
    </figure>
  );
}

function Status({ tone, text }: { tone: "ok" | "muted"; text: string }) {
  return (
    <div className="flex min-h-44 flex-col items-center justify-center gap-3 text-center">
      <span
        className={`flex size-14 items-center justify-center rounded-full ${tone === "ok" ? "bg-brand-500 text-white" : "bg-paper text-muted"}`}
      >
        {tone === "ok" ? "✓" : "–"}
      </span>
      <p className="text-sm text-muted">{text}</p>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-line py-3">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}
