import { ArrowRight, Bell, BriefcaseBusiness, Link2, Menu, Phone, QrCode, SlidersHorizontal, Store, User } from "lucide-react";
import type { ReactNode } from "react";
import { Wordmark } from "@/shared/components/BrandMark";
import { barcodeFields, counterBusinessFields, HUB_PRESETS, presetFields } from "../data";
import { firstName, useDemo, type Screen } from "../demoContext";
import { IconButton, Scroll } from "../components/ui";

const HUB_ICONS = { personal: Phone, social: Link2, work: BriefcaseBusiness };

interface CardStyle {
  title: string;
  icon: ReactNode;
  iconBackground: string;
  accent: string;
  accentSoft: string;
  border: string;
  wash: string;
  action: string;
}

function BarcodeGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-6.5" fill="currentColor" aria-hidden="true">
      {[3, 5.5, 7, 9.5, 12, 13.5, 16, 18.5, 20].map((x, i) => (
        <rect key={x} x={x} y={5} width={i % 3 === 0 ? 1.6 : 0.9} height={14} rx={0.3} />
      ))}
    </svg>
  );
}

const QR_STYLE: CardStyle = {
  title: "IDENTITY HUB",
  icon: <QrCode className="size-6.5" />,
  iconBackground: "#059669",
  accent: "#047857",
  accentSoft: "#E3F4EC",
  border: "#B7E0CB",
  wash: "linear-gradient(to bottom, #F3FBF7, #FFFFFF)",
  action: "QR",
};

const BARCODE_STYLE: CardStyle = {
  title: "BILLING COUNTER",
  icon: <BarcodeGlyph />,
  iconBackground: "#122542",
  accent: "#0B2545",
  accentSoft: "#E6ECF4",
  border: "#C8D4E3",
  wash: "linear-gradient(to bottom, #F2F5F9, #FFFFFF)",
  action: "POS",
};

interface Row {
  key: string;
  title: string;
  subtitle: string;
  Icon: typeof Phone;
  go: Screen;
}

function ShareCard({ style, rows, onOpen }: { style: CardStyle; rows: Row[]; onOpen: (screen: Screen) => void }) {
  return (
    <section
      className="mb-4 overflow-hidden rounded-pass border-[1.5px]"
      style={{ borderColor: style.border, background: style.wash, boxShadow: `0 8px 20px ${style.border}4d` }}
    >
      <div className="flex items-center gap-3 px-4 pt-4">
        <span className="grid size-11 place-items-center rounded-[14px] text-white" style={{ background: style.iconBackground }}>
          {style.icon}
        </span>
        <h3 className="truncate font-sans text-[15.5px] font-extrabold tracking-[0.3px] text-ink">{style.title}</h3>
      </div>
      <div className="p-2">
        {rows.map((row, i) => (
          <div key={row.key}>
            {i > 0 && <div className="mr-2 ml-14.5 h-px" style={{ background: `${style.border}99` }} />}
            <button
              type="button"
              onClick={() => onOpen(row.go)}
              className="flex w-full items-center gap-3 rounded-[14px] px-2 py-3 text-left transition hover:bg-black/3 active:scale-[0.99]"
            >
              <span className="grid size-9.5 shrink-0 place-items-center rounded-xl" style={{ background: style.accentSoft, color: style.accent }}>
                <row.Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15.5px] leading-tight font-bold text-ink">{row.title}</span>
                <span className="mt-0.5 block text-xs leading-snug font-medium text-muted">{row.subtitle}</span>
              </span>
              <span className="flex items-center gap-0.5 rounded-lg bg-[#EEF2F6] px-2 py-1 text-[11.5px] font-extrabold text-ink-soft">
                {style.action}
                <ArrowRight className="size-3.25" />
              </span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

const CUSTOM_POS = { key: "custom", title: "Custom POS", subtitle: "Choose the fields your barcode carries", Icon: SlidersHorizontal };
const CUSTOM_QR = { key: "custom", title: "Custom", subtitle: "Share your custom QR pass", Icon: SlidersHorizontal };

export function HomeScreen() {
  const { details, push, say, setMenu } = useDemo();
  const name = firstName(details);
  return (
    <>
      <div className="relative shrink-0 bg-[#122542] text-white">
        <div className="flex h-19 items-center justify-between px-1.5">
          <IconButton label="Menu" onClick={() => setMenu(true)}>
            <Menu className="size-6" />
          </IconButton>
          <Wordmark height={40} tagline onDark />
          <IconButton label="Notifications" onClick={() => say("No new notifications.")}>
            <Bell className="size-6" />
          </IconButton>
        </div>
      </div>
      <Scroll className="px-5 pt-4 pb-28">
        <h2 className="truncate px-1 pt-2 pb-3 text-[28px] leading-[1.15] font-bold tracking-[-0.7px] text-ink">
          {name ? `Hey ${name}` : "Hey there"}
        </h2>
        <ShareCard
          style={BARCODE_STYLE}
          onOpen={push}
          rows={[
            {
              key: "individual",
              title: "Individual",
              subtitle: "Name, contact, email & more",
              Icon: User,
              go: {
                name: "barcode",
                keys: presetFields("individual", barcodeFields(details)).map((f) => f.key),
                source: "personal",
                heading: "Individual",
                from: "counter",
              },
            },
            {
              key: "business",
              title: "Business",
              subtitle: "Business name, contact, GST & more",
              Icon: Store,
              go: {
                name: "barcode",
                keys: counterBusinessFields(details).map((f) => f.key),
                source: "business",
                heading: "Business",
                subject: details.bizName,
                from: "counter",
              },
            },
            { ...CUSTOM_POS, go: { name: "pick", format: "barcode" } },
          ]}
        />
        <ShareCard
          style={QR_STYLE}
          onOpen={push}
          rows={[
            ...HUB_PRESETS.map((p) => ({
              key: p.id,
              title: p.title,
              subtitle: p.subtitle,
              Icon: HUB_ICONS[p.id],
              go: { name: "qr" as const, preset: p.id },
            })),
            { ...CUSTOM_QR, go: { name: "pick", format: "live" } },
          ]}
        />
      </Scroll>
    </>
  );
}
