import { CameraOff, CloudUpload, EyeOff, Fingerprint, ListChecks, LockKeyhole, Tag, UserX } from "lucide-react";
import { reveal, usePointerGlow } from "@/shared/motion";

const POINTS = [
  {
    Icon: LockKeyhole,
    title: "Encrypted on your phone",
    body: "Your details live in an encrypted store, locked with a key from your phone’s secure keystore.",
  },
  {
    Icon: UserX,
    title: "No account, no login",
    body: "There’s no sign-up. Your details leave your phone only when you share them or back them up.",
  },
  {
    Icon: EyeOff,
    title: "Hidden until you show it",
    body: "Every QR code opens blurred. It appears only when you tap Show QR code, with the phone turned to the other person.",
  },
  {
    Icon: CameraOff,
    title: "No screenshots",
    body: "SilenDot blocks screenshots and screen recording, on Android and iPhone.",
  },
  {
    Icon: Tag,
    title: "Labels, not values",
    body: "Each barcode is named, like “Full name”, and a phone number shows only its last 4 digits. The person behind you never sees it in full.",
  },
  {
    Icon: ListChecks,
    title: "You pick every time",
    body: "Nothing goes into a code unless you pick it.",
  },
  {
    Icon: Fingerprint,
    title: "App lock, always on",
    body: "A 4-digit MPIN, plus fingerprint or face unlock if you want it. SilenDot asks when it opens, and again after 15 minutes away.",
  },
  {
    Icon: CloudUpload,
    title: "New phone, same details",
    body: "Move everything phone to phone, encrypted end to end. Or keep password-locked backups on Google Drive, iCloud on iPhone, or in a file that nobody, not even SilenDot, can open without your password.",
  },
];

export function PrivacySection() {
  const glow = usePointerGlow<HTMLElement>();
  return (
    <section id="privacy" ref={glow} className="pointer-glow relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="aurora aurora-b -top-56 right-0 size-144 bg-brand-500/20" />
      </div>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 {...reveal(0, "title")} className="max-w-[20ch] text-3xl font-bold tracking-tight sm:text-4xl">
          Built so your details stay yours.
        </h2>

        <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8">
          {POINTS.map((point, i) => (
            <li
              key={point.title}
              {...reveal((i % 4) + Math.floor(i / 4), "up")}
              className="-m-4 flex gap-4 rounded-2xl p-4 transition-colors duration-300 hover:bg-white/5 lg:m-0 lg:flex-col lg:bg-white/3 lg:p-6 lg:ring-1 lg:ring-white/8"
            >
              <span
                aria-hidden="true"
                className="icon-pop grid size-11 shrink-0 place-items-center rounded-xl bg-mint/12 text-mint ring-1 ring-mint/20"
              >
                <point.Icon className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold">{point.title}</h3>
                <p className="mt-2 leading-relaxed text-on-ink-muted lg:text-[15px]">{point.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
