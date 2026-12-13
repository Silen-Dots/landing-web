import type { CSSProperties } from "react";
import { AtSign, BriefcaseBusiness, Phone } from "lucide-react";
import { usePlayWhenVisible } from "@/shared/motion";
import { DemoPhone, Tap } from "./DemoPhone";

const SCREENS = [
  { src: "app-contacts", className: "ct-list" },
  { src: "app-contact", className: "ct-detail" },
];

const ACTIONS = [
  { label: "Call", Icon: Phone },
  { label: "Social links", Icon: AtSign },
  { label: "Work", Icon: BriefcaseBusiness },
];

export function ContactsDemo() {
  const ref = usePlayWhenVisible<HTMLDivElement>();
  return (
    <div ref={ref} data-demo className="contacts-demo grid grid-cols-[minmax(0,15rem)_auto] items-center justify-center gap-5 sm:gap-8">
      <DemoPhone
        screens={SCREENS}
        label="The Contacts list in SilenDot; tapping a contact opens their details with calls, social links and work details"
      >
        <Tap x={326} y={840} className="ct-tap" />
      </DemoPhone>
      <ul aria-hidden="true" className="flex flex-col gap-3">
        {ACTIONS.map(({ label, Icon }, i) => (
          <li
            key={label}
            className="ct-chip flex w-max items-center gap-2.5 rounded-full bg-brand-50 px-4 py-2.5 text-sm font-bold text-brand-500 shadow-[0_14px_30px_-18px_rgba(11,37,69,0.5)] sm:text-base"
            style={{ "--i": i } as CSSProperties}
          >
            <Icon className="size-5" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
