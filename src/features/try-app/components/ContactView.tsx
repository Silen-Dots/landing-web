import { AtSign, Globe, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { useDemo } from "../demoContext";
import { WhatsAppGlyph } from "./ui";

const initialsOf = (name: string) => {
  const words = name.split(/\s+/).filter((w) => /^[\p{L}\p{N}]/u.test(w));
  const picked = words.length > 1 ? [words[0]!, words[words.length - 1]!] : words;
  return picked
    .map((w) => w[0])
    .join("")
    .toUpperCase();
};

export function Initials({ name, size = 52 }: { name: string; size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full bg-ink font-bold text-white"
      style={{ width: size, height: size, fontSize: size * 0.3 }}
    >
      {initialsOf(name)}
    </span>
  );
}

export type Action = "call" | "whatsapp" | "mail";

const ACTIONS: Record<Action, { label: string; what: string; icon: ReactNode }> = {
  call: { label: "Call", what: "your dialler", icon: <Phone className="size-5 text-brand-500" /> },
  whatsapp: { label: "WhatsApp", what: "WhatsApp", icon: <WhatsAppGlyph size={21} /> },
  mail: { label: "Email", what: "your mail app", icon: <Mail className="size-5 text-brand-500" /> },
};

export interface InfoRow {
  label: string;
  value?: string;
  actions?: Action[];
}

export function GroupTitle({ children }: { children: ReactNode }) {
  return <h4 className="pt-5 pb-2 pl-1 font-sans text-[13px] font-semibold text-muted">{children}</h4>;
}

export function InfoGroup({ title, rows }: { title: string; rows: InfoRow[] }) {
  const { say } = useDemo();
  const shown = rows.filter((r) => r.value?.trim());
  if (!shown.length) return null;
  return (
    <section>
      <GroupTitle>{title}</GroupTitle>
      <div className="overflow-hidden rounded-[20px] bg-surface">
        {shown.map((r, i) => (
          <div key={r.label} className={`flex items-center gap-2 px-4 py-3 ${i > 0 ? "border-t border-line" : ""}`}>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold text-muted">{r.label}</p>
              <p className="mt-0.5 truncate text-[15.5px] font-medium text-ink">{r.value}</p>
            </div>
            {r.actions?.map((a) => (
              <button
                key={a}
                type="button"
                aria-label={`${ACTIONS[a].label} ${r.value}`}
                title={ACTIONS[a].label}
                onClick={() => say(`In the app, this opens ${ACTIONS[a].what}.`)}
                className="grid size-9 shrink-0 place-items-center rounded-full transition hover:bg-brand-50"
              >
                {ACTIONS[a].icon}
              </button>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export type CardIcon = "phone" | "mail" | "web" | "address";

const CARD_ICONS: Record<CardIcon, typeof Phone> = { phone: Phone, mail: Mail, web: Globe, address: MapPin };

export function IdCard({
  kicker,
  title,
  subtitle,
  titleMint = false,
  rows,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  titleMint?: boolean;
  rows: { icon: CardIcon; value?: string }[];
}) {
  const shown = rows.filter((r) => r.value?.trim());
  return (
    <div className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#0b2545_0%,#102f4a_55%,#0f4148_100%)] px-5.5 py-5.5 text-white shadow-[0_14px_30px_-14px_rgba(11,37,69,0.6)]">
      <span aria-hidden="true" className="absolute right-3 bottom-3 flex h-24 items-end gap-0.75 opacity-[0.08]">
        {[3, 1, 2, 1, 3, 1, 1, 2].map((w, i) => (
          <span key={i} className="h-full bg-white" style={{ width: w * 2 }} />
        ))}
        <span className="ml-2 grid size-16 grid-cols-3 gap-1">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={`rounded-xs bg-white ${i % 3 === 1 ? "opacity-40" : ""}`} />
          ))}
        </span>
      </span>
      {kicker && <p className="text-[13px] font-bold tracking-[2px] text-mint uppercase">{kicker}</p>}
      <p className={`${kicker ? "mt-5" : ""} text-lg font-bold ${titleMint ? "text-mint" : "text-white"}`}>{title}</p>
      {subtitle && <p className="mt-0.5 text-[14.5px] font-medium text-white/75">{subtitle}</p>}
      {shown.length > 0 && (
        <div className="relative mt-5 space-y-2.5">
          {shown.map((r) => {
            const Icon = CARD_ICONS[r.icon];
            return (
              <p key={r.icon + r.value} className="flex items-center gap-3 text-[13.5px] font-medium">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/8">
                  <Icon className="size-4 text-mint" />
                </span>
                <span className="min-w-0 flex-1">{r.value}</span>
              </p>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function SocialChips({ socials }: { socials: { label: string; value: string }[] }) {
  const { say } = useDemo();
  return (
    <section>
      <GroupTitle>Social media</GroupTitle>
      <div className="flex flex-wrap gap-2 rounded-[20px] bg-surface p-4">
        {socials.map((s) => (
          <button
            key={s.label}
            type="button"
            title={s.value}
            onClick={() => say(`In the app, this opens ${s.label}.`)}
            className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[13px] font-semibold text-ink transition hover:bg-paper"
          >
            <AtSign className="size-4 text-brand-500" />
            {s.label}
          </button>
        ))}
      </div>
    </section>
  );
}
