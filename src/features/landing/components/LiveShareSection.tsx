import { useEffect, useRef, useState } from "react";
import {
  BookmarkPlus,
  ChevronLeft,
  CircleCheck,
  Mail,
  MessageCircle,
  Phone as PhoneIcon,
  ScanQrCode,
} from "lucide-react";
import { usePlayWhenVisible } from "@/shared/motion";
import { DotQr } from "@/shared/components/DotQr";
import { reveal } from "@/shared/motion";

/** What a Live code holds: a room and a key, never the details themselves. */
const LIVE_CODE =
  "silendot://l/Demo0Room0For0Website0#not-a-real-key-just-the-shape-of-one";
const CODE = 47;
const CHOICES = [83, CODE, 29];

const PRESETS: { name: string; body: string; details: [string, string][] }[] = [
  {
    name: "Basic",
    body: "Name, contact, email",
    details: [
      ["Full name", "Asha Rao"],
      ["Primary contact", "98765 43210"],
      ["Email", "asha@example.com"],
    ],
  },
  {
    name: "Social",
    body: "Instagram, X & more",
    details: [
      ["Full name", "Asha Rao"],
      ["Instagram", "@asha.rao"],
      ["X", "@asharao"],
      ["Threads", "@asha.rao.example"],
      ["Facebook", "asha.rao.example"],
      ["YouTube", "@asharao-example"],
    ],
  },
  {
    name: "Work",
    body: "Designation, company & more",
    details: [
      ["Full name", "Asha Rao"],
      ["Designation", "Product designer"],
      ["Company", "Northwind Labs"],
      ["Work email", "asha@northwind.example.com"],
    ],
  },
];
const FLY_MS = 950;

type Step = "idle" | "asking" | "sending" | "received" | "denied" | "wrong";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Live share, played by the reader: Ravi scans, Asha's phone asks first,
 * and the details only move when she taps the number on his screen. All motion here answers a
 * click.
 */
export function LiveShareSection() {
  const [step, setStep] = useState<Step>("idle");
  const [picked, setPicked] = useState<string[]>(["Basic"]);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const chosen = PRESETS.filter((preset) => picked.includes(preset.name));
  const details = [
    ...new Map(
      chosen.flatMap((preset) => preset.details).map((d) => [d[0], d] as const),
    ).values(),
  ];
  const labels = details.map(([label]) => label).join(", ");
  const summary =
    chosen.length === 1
      ? `${chosen[0]!.name} · ${labels}`
      : `${chosen.map((p) => p.name).join(" + ")} · ${details.length} details`;

  const toggle = (name: string) => {
    window.clearTimeout(timer.current);
    setStep("idle");
    setPicked((current) =>
      current.includes(name)
        ? current.length > 1
          ? current.filter((n) => n !== name)
          : current
        : [...current, name],
    );
  };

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
          <h2
            {...reveal(0, "title")}
            className="max-w-[15ch] text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Meeting someone? Let them ask, and you decide.
          </h2>
          <p
            {...reveal(1)}
            className="max-w-136 text-lg leading-relaxed text-muted"
          >
            Identity Hub shows a live QR code that holds nothing. When someone
            scans it with SilenDot, your phone asks first. To share, you tap the
            number on their screen. Only what you picked is sent, encrypted from
            your phone to theirs. Try it.
          </p>
        </div>

        <ul
          className="mt-10 grid gap-3 sm:grid-cols-3"
          aria-label="What Asha shares"
        >
          {PRESETS.map((preset, i) => {
            const on = picked.includes(preset.name);
            return (
              <li key={preset.name} {...reveal(i + 1, "zoom")}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(preset.name)}
                  className={`flex h-full w-full items-start justify-between gap-3 rounded-2xl px-5 py-4 text-left transition-[background-color,box-shadow] duration-200 ${
                    on
                      ? "bg-brand-50 ring-2 ring-brand-500"
                      : "bg-paper ring-1 ring-line hover:ring-ink/30"
                  }`}
                >
                  <span>
                    <span className="block font-bold">{preset.name}</span>
                    <span className="mt-1 block text-sm text-muted">
                      {preset.body}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold transition-colors ${
                      on
                        ? "bg-brand-500 text-white"
                        : "bg-white text-transparent ring-1 ring-line"
                    }`}
                  >
                    ✓
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-sm text-muted">
          Pick one or more, like in the app, then scan Asha’s code below. Custom
          lets you choose each detail.
        </p>

        <div
          {...reveal(0, "zoom")}
          className="mt-14 grid items-center gap-6 lg:grid-cols-[1fr_7rem_1fr] lg:gap-4"
        >
          {/* Asha: the one sharing. */}
          <Phone owner="Asha’s phone">
            <div className="relative">
              <div className="rounded-[22px] bg-ink p-2">
                <p className="px-3 pt-2 pb-3 text-sm text-on-ink-muted">
                  <span className="block text-base font-bold text-white">
                    Asha
                  </span>
                  {summary}
                </p>
                <div className="rounded-2xl bg-white p-4">
                  {step === "received" || step === "sending" ? (
                    <Status
                      tone="ok"
                      text="Sent through SilenDot, encrypted end to end."
                    />
                  ) : step === "denied" ? (
                    <Status tone="muted" text="You didn’t share anything." />
                  ) : step === "wrong" ? (
                    <Status
                      tone="muted"
                      text="That wasn’t the number on their screen, so nothing was shared."
                    />
                  ) : (
                    <>
                      <DotQr
                        value={LIVE_CODE}
                        label="A Live code, holding no details"
                        className="mx-auto w-full max-w-44"
                      />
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
                  <p className="text-lg font-bold">Ravi wants your details</p>
                  <p className="mt-1 text-sm text-muted">
                    To share, tap the number on their screen.
                  </p>
                  <div className="my-3 grid grid-cols-3 gap-2">
                    {CHOICES.map((number) => (
                      <button
                        key={number}
                        type="button"
                        onClick={() => pick(number)}
                        aria-label={`Code ${number}`}
                        className="rounded-xl py-2.5 text-2xl font-bold tracking-[0.15em] text-brand-500 ring-[1.5px] ring-line hover:bg-brand-50 hover:ring-brand-500"
                      >
                        {number}
                      </button>
                    ))}
                  </div>
                  <p className="text-sm">They’ll get: {labels}.</p>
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
                style={{
                  animation: `packet-fly ${FLY_MS}ms cubic-bezier(.4,0,.2,1) both`,
                }}
              >
                <LockIcon />
              </span>
            )}
          </div>

          {/* Ravi: the one asking. */}
          <Phone owner="Ravi’s phone">
            {step === "received" ? (
              <ScanResult
                details={details}
                onScanAgain={() => setStep("idle")}
              />
            ) : (
              <div className="flex min-h-72 flex-col justify-center rounded-[22px] bg-paper p-5 text-center">
                {step === "idle" && (
                  <>
                    <div className="mx-auto size-28 rounded-2xl border-4 border-dashed border-ink/25" />
                    <p className="mt-4 text-sm text-muted">
                      Point the camera at Asha’s code
                    </p>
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
                    <p className="text-sm text-muted">
                      Asking Asha. She taps this number on her phone:
                    </p>
                    <p className="my-3 text-5xl font-bold tracking-[0.2em] text-brand-500">
                      {CODE}
                    </p>
                    <p className="text-sm text-muted">
                      Nothing arrives until she taps it.
                    </p>
                  </>
                )}
                {step === "sending" && (
                  <p className="text-sm text-muted">Receiving…</p>
                )}
                {(step === "denied" || step === "wrong") && (
                  <p className="text-sm text-muted">
                    Asha didn’t share anything.
                  </p>
                )}
              </div>
            )}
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
            The two-digit number proves it’s the phone in front of you, and each
            code expires after 45 seconds, so a photo of it is useless. Both
            phones need the internet. SilenDot’s relay passes the sealed message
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
      <span
        aria-hidden="true"
        className="mx-auto mt-1.5 block h-1 w-28 overflow-hidden rounded-full bg-line"
      >
        <span
          className="block h-full rounded-full bg-brand-500 transition-[width] duration-1000 ease-linear"
          style={{ width: `${(left / LIFETIME) * 100}%` }}
        />
      </span>
    </p>
  );
}

function Phone({
  owner,
  children,
}: {
  owner: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="mx-auto w-full max-w-xs">
      <div className="rounded-[36px] bg-white p-3 shadow-[0_30px_70px_-35px_rgba(11,37,69,0.45)] ring-1 ring-line">
        {children}
      </div>
      <figcaption className="mt-3 text-center text-sm font-semibold text-muted">
        {owner}
      </figcaption>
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

const SOCIAL_LABELS = new Set(["Instagram", "Threads", "X", "Facebook", "YouTube"]);

function ScanResult({
  details,
  onScanAgain,
}: {
  details: (readonly [string, string])[];
  onScanAgain: () => void;
}) {
  const [saved, setSaved] = useState(false);
  const valueOf = (label: string) => details.find(([l]) => l === label)?.[1];
  const name = valueOf("Full name") ?? "";
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const phone = valueOf("Primary contact");
  const email = valueOf("Email");
  const socials = details.filter(([label]) => SOCIAL_LABELS.has(label));
  const designation = valueOf("Designation");
  const workEmail = valueOf("Work email");
  const company = valueOf("Company");
  const hasPersonal = Boolean(phone || email || socials.length);

  return (
    <div className="overflow-hidden rounded-[22px] bg-paper text-left">
      <div className="flex items-center gap-3 bg-ink px-4 py-3.5 text-white">
        <ChevronLeft aria-hidden="true" className="size-5" />
        <p className="text-sm font-bold">Scanned details</p>
      </div>
      <div className="px-3.5 pt-4 pb-3">
        <div className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-full bg-ink text-sm font-bold text-white">
            {initials}
          </span>
          <p className="text-lg font-bold">{name}</p>
        </div>

        {hasPersonal && (
          <>
            <p className="mt-4 mb-2 px-1 text-xs font-semibold text-muted">
              Personal
            </p>
            <dl className="divide-y divide-line overflow-hidden rounded-2xl bg-white ring-1 ring-line">
              {phone && (
                <ResultRow label="Primary contact" value={phone}>
                  <PhoneIcon className="size-4 text-brand-500" />
                  <MessageCircle className="size-4 text-[#25d366]" />
                </ResultRow>
              )}
              {email && (
                <ResultRow label="Email" value={email}>
                  <Mail className="size-4 text-brand-500" />
                </ResultRow>
              )}
              {socials.length > 0 && (
                <div className="px-3.5 py-2.5">
                  <dt className="text-xs text-muted">Social media</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {socials.map(([label, value]) => (
                      <span
                        key={label}
                        title={value}
                        className="rounded-full bg-white px-3 py-1 text-xs font-semibold ring-1 ring-line"
                      >
                        {label}
                        <span className="sr-only">: {value}</span>
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </>
        )}

        {(designation || company) && (
          <>
            <p className="mt-4 mb-2 px-1 text-xs font-semibold text-muted">
              Work
            </p>
            <div className="rounded-2xl bg-[linear-gradient(135deg,#071a33,var(--color-ink),#0f4a4f)] p-4 text-white shadow-[0_12px_24px_-14px_rgba(11,37,69,0.7)]">
              {company && (
                <p className="text-[0.65rem] font-bold tracking-[0.16em] text-mint uppercase">
                  {company}
                </p>
              )}
              <p className="mt-2.5 font-bold">{name}</p>
              {designation && (
                <p className="text-sm text-on-ink-muted">{designation}</p>
              )}
              {workEmail && (
                <p className="mt-4 flex items-center gap-2.5 text-xs">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/10">
                    <Mail aria-hidden="true" className="size-3.5 text-mint" />
                  </span>
                  <span className="sr-only">Work email: </span>
                  <span className="truncate">{workEmail}</span>
                </p>
              )}
            </div>
          </>
        )}

        <button
          type="button"
          disabled={saved}
          onClick={() => setSaved(true)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-ink py-2.5 text-sm font-bold text-white transition-colors enabled:hover:bg-ink-soft disabled:bg-brand-500"
        >
          {saved ? (
            <CircleCheck aria-hidden="true" className="size-4" />
          ) : (
            <BookmarkPlus aria-hidden="true" className="size-4" />
          )}
          {saved ? "Saved to SilenDot" : "Save to SilenDot"}
        </button>
        <button
          type="button"
          onClick={onScanAgain}
          className="mt-1 flex w-full items-center justify-center gap-2 py-2 text-sm font-bold text-brand-500 hover:text-ink"
        >
          <ScanQrCode aria-hidden="true" className="size-4" />
          Scan another code
        </button>
      </div>
    </div>
  );
}

function ResultRow({
  label,
  value,
  children,
}: {
  label: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 px-3.5 py-2.5">
      <div className="min-w-0 flex-1">
        <dt className="text-xs text-muted">{label}</dt>
        <dd className="truncate text-sm font-medium">{value}</dd>
      </div>
      <span aria-hidden="true" className="flex gap-3">
        {children}
      </span>
    </div>
  );
}

function LockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      aria-hidden="true"
    >
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}
