import { reveal } from "@/shared/motion";
import { PhoneShot } from "./PhoneShot";

const SHOTS = [
  {
    src: "qr-hidden",
    alt: "A blurred QR code with a Show QR code button",
    caption: "Hidden until you tap Show QR code",
  },
  {
    src: "qr-live",
    alt: "A live QR code sharing Personal, Social and Work details, expiring in 41 seconds",
    caption: "Personal, Social and Work in one live code",
  },
  {
    src: "barcode",
    alt: "A barcode labelled Full name, 1 of 10, with a Done scanning button",
    caption: "One barcode at a time for the cashier",
  },
];

export function AppScreens() {
  return (
    <section aria-labelledby="screens-title" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 id="screens-title" {...reveal(0, "title")} className="max-w-[20ch] text-3xl font-bold tracking-tight sm:text-4xl">
          What it looks like on your phone.
        </h2>
        <p {...reveal(1)} className="mt-5 max-w-[36rem] text-lg leading-relaxed text-muted">
          The screen names each detail, never the value, so the person behind you sees “Primary phone”, not your
          number. Screens show sample details.
        </p>
        <div className="-mx-5 mt-14 flex snap-x snap-mandatory gap-8 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {SHOTS.map((shot, i) => (
            <div key={shot.src} {...reveal(i + 1, "zoom")} className="w-60 shrink-0 snap-center sm:w-full">
              <div className={i === 1 ? "parallax-fast" : "parallax-slow"}>
                <PhoneShot {...shot} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
