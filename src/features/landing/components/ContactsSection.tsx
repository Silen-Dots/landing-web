import { reveal } from "@/shared/motion";
import { PhoneShot } from "./PhoneShot";

const FEATURES = [
  "Scan with the green button, or pick a photo of a code",
  "Save to SilenDot or straight to your phone’s contacts",
  "Same person, new details? Update them or save a new card. Nothing is saved twice",
  "Call, WhatsApp, email, map, LinkedIn or Instagram in one tap",
  "Search anything they shared, filter by people or businesses, list or grid",
  "Deleted by mistake? The trash keeps contacts for 30 days",
];

export function ContactsSection() {
  return (
    <section id="contacts" className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
      <div>
        <h2 {...reveal(0, "title")} className="max-w-[18ch] text-3xl font-bold tracking-tight sm:text-4xl">
          Everyone you scan, in one place.
        </h2>
        <p {...reveal(1)} className="mt-5 max-w-[32rem] text-lg leading-relaxed text-muted">
          Someone shows you their code? Scan it, and their details arrive ready to call or save. No typing a number
          someone reads out to you.
        </p>
        <ul className="mt-8 flex flex-col gap-3.5">
          {FEATURES.map((feature, i) => (
            <li key={feature} {...reveal(i + 2, "left")} className="flex gap-3 text-lg">
              <span aria-hidden="true" className="pulse-dot mt-2.5 size-2 shrink-0 rounded-full bg-brand-500" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-5 sm:gap-8">
        <div {...reveal(1, "zoom")}>
          <div className="parallax-slow">
            <PhoneShot src="scanned" alt="Scanned details with Call, WhatsApp and Email buttons and Save to SilenDot App" caption="Just scanned" />
          </div>
        </div>
        <div {...reveal(3, "zoom")} className="sm:mt-16">
          <div className="parallax-fast">
            <PhoneShot src="contacts" alt="The Contacts list with search, filters and quick-action icons" caption="Your contacts" />
          </div>
        </div>
      </div>
    </section>
  );
}
