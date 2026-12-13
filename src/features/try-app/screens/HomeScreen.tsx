import { ArrowRight, Bell, BriefcaseBusiness, Link2, Menu, Phone, Plus, QrCode, SlidersHorizontal, Store, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { Wordmark } from "@/shared/components/BrandMark";
import { barcodeFields, counterBusinessFields, HUB_PRESETS, presetFields, type PresetId } from "../data";
import { firstName, useDemo, type Screen } from "../demoContext";
import { IconButton, Scroll } from "../components/ui";

const HUB_ICONS: Record<PresetId, typeof Phone> = { personal: Phone, social: Link2, work: BriefcaseBusiness };

function BarcodeMark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      {[2, 4.5, 6, 8.5, 11, 12.5, 15, 17.5, 19, 21].map((x, i) => (
        <rect key={x} x={x} y={3} width={i % 3 === 0 ? 1.6 : 0.9} height={18} rx={0.3} />
      ))}
    </svg>
  );
}

function Watermark({ qr, className }: { qr: boolean; className: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute -right-3 -bottom-3.5 ${className}`}>
      {qr ? <QrCode className="size-22" strokeWidth={1.6} /> : <BarcodeMark className="size-22" />}
    </span>
  );
}

function Section({ icon, title, subtitle, children }: { icon: ReactNode; title: string; subtitle: string; children: ReactNode }) {
  return (
    <section className="mb-4 rounded-pass bg-surface p-4 shadow-[0_4px_20px_rgba(11,37,69,0.06)]">
      <div className="flex items-center gap-3.5">
        <span className="text-brand-500">{icon}</span>
        <div className="min-w-0">
          <h3 className="truncate font-sans text-[15px] font-semibold text-ink">{title}</h3>
          <p className="truncate text-xs text-muted">{subtitle}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2">{children}</div>
    </section>
  );
}

function ArrowPill() {
  return (
    <span aria-hidden="true" className="relative inline-flex shrink-0 rounded-pass bg-brand-500 px-3 py-0.75 text-white">
      <ArrowRight className="size-4" />
    </span>
  );
}

const tile = "relative overflow-hidden rounded-[20px] p-3 text-left transition active:scale-[0.98]";
const dashed = "border-[1.5px] border-dashed border-[#aab8c9] bg-[#f0f4fa] hover:bg-[#e8eef6]";

function Tile({
  title,
  subtitle,
  icon,
  onClick,
  className,
  dark = false,
  trailing,
  children,
}: {
  title: string;
  subtitle: string;
  icon: ReactNode;
  onClick: () => void;
  className: string;
  dark?: boolean;
  trailing?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} className={`${tile} ${className}`}>
      {children}
      <span className="relative flex items-center justify-between">
        {icon}
        {trailing}
      </span>
      <span className={`relative mt-3 block truncate text-[15px] font-semibold ${dark ? "text-white" : "text-ink"}`}>{title}</span>
      <span className={`relative mt-0.5 line-clamp-2 min-h-8 text-xs leading-4 ${dark ? "text-on-ink-muted" : "text-muted"}`}>
        {subtitle}
      </span>
    </button>
  );
}

const passIcon = (Icon: typeof Phone) => (
  <span className="grid size-8 place-items-center rounded-full bg-ink-soft text-white">
    <Icon className="size-4" />
  </span>
);

export function HomeScreen() {
  const { details, push, say, setMenu } = useDemo();
  const name = firstName(details);
  const open = (screen: Screen) => () => push(screen);
  const individual: Screen = {
    name: "barcode",
    keys: presetFields("individual", barcodeFields(details)).map((f) => f.key),
    source: "personal",
    heading: "Individual",
    from: "counter",
  };
  const business: Screen = {
    name: "barcode",
    keys: counterBusinessFields(details).map((f) => f.key),
    source: "business",
    heading: "Business",
    subject: details.bizName,
    from: "counter",
  };
  return (
    <>
      <div className="relative shrink-0 bg-[#122542] text-white">
        <div className="flex h-19 items-center justify-between px-1.5">
          <IconButton label="Menu" onClick={() => setMenu(true)}>
            <Menu className="size-6" />
          </IconButton>
          <Wordmark height={34} tagline onDark />
          <IconButton label="Notifications" onClick={() => say("No new notifications.")}>
            <Bell className="size-6" />
          </IconButton>
        </div>
      </div>
      <Scroll className="px-5 pt-4 pb-28">
        <h2 className="truncate px-1 pt-2 pb-3 font-sans text-xl font-bold text-brand-500">
          {name ? `Hey ${name}` : "Hey there"}
        </h2>
        <Section icon={<BarcodeMark className="size-7" />} title="BILLING COUNTER" subtitle="Share info by barcode">
          <div className="grid grid-cols-2 gap-2">
            <Tile
              title="Individual"
              subtitle="Name, contact, email & more"
              dark
              onClick={open(individual)}
              className="bg-linear-to-br from-[#122542] to-ink shadow-[0_4px_12px_rgba(11,37,69,0.15)]"
              icon={
                <span className="grid size-10 place-items-center rounded-full border border-white/12 bg-white/8 text-mint">
                  <UserRound className="size-5" />
                </span>
              }
            >
              <Watermark qr={false} className="text-white/12" />
            </Tile>
            <button type="button" onClick={open(business)} className={`${tile} border border-line bg-[#f2f5f9] hover:bg-[#e9eef5]`}>
              <Watermark qr={false} className="text-ink/8" />
              <span className="relative grid size-10 place-items-center rounded-full bg-surface text-ink shadow-[0_2px_6px_rgba(11,37,69,0.06)]">
                <Store className="size-5" />
              </span>
              <span className="relative mt-3 block truncate text-[15px] font-semibold text-ink">Business</span>
              <span className="relative mt-0.5 block truncate text-xs text-muted">Business name, contact, GST &amp; more</span>
              <span className="relative mt-2 block truncate rounded border border-line bg-surface px-2 py-1 text-[11px] font-semibold tracking-[0.8px] text-[#047857] tabular-nums">
                GST: {details.gstin}
              </span>
            </button>
          </div>
          <button
            type="button"
            onClick={open({ name: "pick", format: "barcode" })}
            className={`${tile} flex items-center gap-3 ${dashed}`}
          >
            <span aria-hidden="true" className="pointer-events-none absolute right-11 -bottom-5.5 text-ink/5">
              <BarcodeMark className="size-22" />
            </span>
            <span className="relative grid size-12 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#122542] to-ink p-1 shadow-[0_3px_8px_rgba(11,37,69,0.15)]">
              <span className="grid size-full place-items-center rounded-full border border-white/12 bg-white/8 text-mint">
                <SlidersHorizontal className="size-5" />
              </span>
            </span>
            <span className="relative min-w-0 flex-1">
              <span className="block truncate text-[15px] font-semibold text-ink">Custom POS</span>
              <span className="mt-0.5 block text-xs leading-4 text-muted">Choose the fields your barcode carries</span>
            </span>
            <span className="relative">
              <ArrowPill />
            </span>
          </button>
        </Section>

        <Section icon={<QrCode className="size-7" />} title="IDENTITY HUB" subtitle="Share contact by QR">
          <div className="grid grid-cols-2 gap-2">
            {HUB_PRESETS.map((p) => (
              <Tile
                key={p.id}
                title={p.title}
                subtitle={p.subtitle}
                onClick={open({ name: "qr", preset: p.id })}
                className="border border-[#c8d4e3] bg-[#f0f4fa] hover:bg-[#e8eef6]"
                icon={passIcon(HUB_ICONS[p.id])}
              >
                <Watermark qr className="text-ink/8" />
              </Tile>
            ))}
            <Tile
              title="Custom"
              subtitle="Share your custom QR pass"
              onClick={open({ name: "pick", format: "live" })}
              className={dashed}
              icon={passIcon(Plus)}
              trailing={<ArrowPill />}
            >
              <Watermark qr className="text-ink/8" />
            </Tile>
          </div>
        </Section>
      </Scroll>
    </>
  );
}
