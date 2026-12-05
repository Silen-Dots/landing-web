import { CameraOff, CloudUpload, EyeOff, Fingerprint, IdCard, ListChecks, LockKeyhole, Tag, UserX } from "lucide-react";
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
    body: "Every code opens blurred. It appears only when you tap Show QR code, with the phone turned to the other person.",
  },
  {
    Icon: CameraOff,
    title: "No screenshots",
    body: "On Android, your details, codes and backups can’t be screenshotted or screen recorded.",
  },
  {
    Icon: IdCard,
    title: "ID numbers masked",
    body: "Aadhaar shows as XXXX XXXX 1234. Seeing the full number takes your fingerprint, face or phone PIN.",
  },
  {
    Icon: Tag,
    title: "Labels, not values",
    body: "The share screen names what’s in the code, like “Primary phone”. The person behind you never sees the number.",
  },
  {
    Icon: ListChecks,
    title: "You pick every time",
    body: "Nothing goes into a code unless you pick it. Aadhaar, passport and driving licence numbers never do.",
  },
  {
    Icon: Fingerprint,
    title: "App lock",
    body: "Ask for your fingerprint, face or phone PIN when SilenDot opens, and after 30 seconds away.",
  },
  {
    Icon: CloudUpload,
    title: "New phone, same details",
    body: "Move everything phone to phone, encrypted end to end. Or keep password-locked backups on Google Drive or in a file that nobody, not even SilenDot, can open without your password.",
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

        <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map((point, i) => (
            <li
              key={point.title}
              {...reveal((i % 3) + Math.floor(i / 3), "up")}
              className="-m-4 flex gap-4 rounded-2xl p-4 transition-colors duration-300 hover:bg-white/5"
            >
              <span
                aria-hidden="true"
                className="icon-pop grid size-11 shrink-0 place-items-center rounded-xl bg-mint/12 text-mint ring-1 ring-mint/20"
              >
                <point.Icon className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold">{point.title}</h3>
                <p className="mt-2 leading-relaxed text-on-ink-muted">{point.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
