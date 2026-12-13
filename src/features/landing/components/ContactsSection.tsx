import { reveal } from "@/shared/motion";
import { ContactsDemo } from "./ContactsDemo";

const FEATURES = [
  "Scan a code, or pick one from a photo",
  "Save them in one tap, never twice",
  "Call, WhatsApp or email in one tap",
  "Search, filter, list or grid",
  "Deleted by mistake? Restore it within 30 days",
  "Birthday reminders for everyone you save",
];

export function ContactsSection() {
  return (
    <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:py-14">
      <div>
        <h2 {...reveal(0, "title")} className="max-w-[18ch] text-3xl font-bold tracking-tight sm:text-4xl">
          Everyone you scan, in one place.
        </h2>
        <p {...reveal(1)} className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
          Scan their code and their details arrive ready to call or save. No typing numbers read out loud.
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
      <div {...reveal(1, "zoom")}>
        <ContactsDemo />
      </div>
    </div>
  );
}
