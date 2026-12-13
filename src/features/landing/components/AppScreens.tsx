import { reveal } from "@/shared/motion";
import { BarcodePhone, HomePhone, HubPhone } from "./IdentityDemos";

const SHOTS = [
  { key: "home", Phone: HomePhone, caption: "Home: Identity Hub for people, Billing Counter for shops" },
  { key: "hub", Phone: HubPhone, caption: "Blurred until you tap Show QR code" },
  { key: "barcode", Phone: BarcodePhone, caption: "One barcode per detail for the cashier" },
];

export function AppScreens() {
  return (
    <section aria-labelledby="screens-title" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 id="screens-title" {...reveal(0, "title")} className="max-w-[20ch] text-3xl font-bold tracking-tight sm:text-4xl">
          What it looks like on your phone.
        </h2>
        <p {...reveal(1)} className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Each barcode is named, like “Full name”, and a phone number shows only its last 4 digits, so the person
          behind you never sees it in full. Screens show sample details.
        </p>
        <div className="scroll-row -mx-5 mt-14 flex snap-x snap-mandatory gap-8 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:mask-none sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {SHOTS.map(({ key, Phone, caption }, i) => (
            <figure key={key} {...reveal(i + 1, "zoom")} className="w-60 shrink-0 snap-center sm:w-full">
              <div className={i === 1 ? "parallax-fast" : "parallax-slow"}>
                <Phone />
                <figcaption className="mt-4 text-center text-sm font-semibold text-muted">{caption}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
