import {
  ArrowLeft,
  AtSign,
  BriefcaseBusiness,
  Building2,
  Cake,
  Check,
  CreditCard,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Receipt,
  Store,
  Sun,
  UserRound,
  Wifi,
} from "lucide-react";
import { Children, Fragment, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Wordmark } from "@/shared/components/BrandMark";
import { useDemo } from "../demoContext";
import type { FieldIcon } from "../data";

export const HEADER = "#122542";

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-[min(23rem,calc(100vw-2rem))] rounded-[2.6rem] bg-[#1b1d21] p-2.5 shadow-[0_40px_80px_-30px_rgba(11,37,69,0.65)] ring-1 ring-[#4a4f57]">
      <span aria-hidden="true" className="absolute top-28 -right-0.75 h-14 w-0.75 rounded-r bg-[#3a3f47]" />
      <span aria-hidden="true" className="absolute top-24 -left-0.75 h-9 w-0.75 rounded-l bg-[#3a3f47]" />
      <div className="try-screen relative h-[min(47rem,calc(100svh-7rem))] min-h-144 overflow-hidden rounded-[2.1rem] bg-paper">
        <div className="try-zoom">{children}</div>
      </div>
    </div>
  );
}

export function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex h-7 shrink-0 items-center justify-between px-6 text-[0.7rem] font-medium ${light ? "text-ink" : "text-white"}`}
    >
      <span>9:41</span>
      <span className="absolute top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-[#0a0b0d] ring-1 ring-[#2a2d33]" />
      <span className="flex items-center gap-1">
        <Wifi className="size-3.5" strokeWidth={3} />
        <span
          className={`rounded-[4px] px-[3px] text-[0.55rem] leading-[0.8rem] font-bold ${light ? "bg-ink text-white" : "bg-white text-[#122542]"}`}
        >
          100
        </span>
      </span>
    </div>
  );
}

export function IconButton({
  label,
  children,
  className = "",
  ...rest
}: { label: string; children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`grid size-10 shrink-0 place-items-center rounded-full transition hover:bg-white/10 active:scale-95 disabled:cursor-default ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function AppBar({
  title,
  back = true,
  center = false,
  leading,
  actions,
  bottom,
}: {
  title?: ReactNode;
  back?: boolean;
  center?: boolean;
  leading?: ReactNode;
  actions?: ReactNode;
  bottom?: ReactNode;
}) {
  const { pop } = useDemo();
  return (
    <div className="relative shrink-0 bg-[#122542] text-white">
      <div className="relative flex h-16 items-center gap-1 px-1.5">
        {leading ??
          (back ? (
            <IconButton label="Back" onClick={pop}>
              <ArrowLeft className="size-6" />
            </IconButton>
          ) : null)}
        <h3
          className={`min-w-0 flex-1 truncate text-[20px] font-semibold ${
            center ? "absolute inset-x-16 text-center" : back || leading ? "pl-2" : "pl-3.5"
          }`}
        >
          {title}
        </h3>
        {center && <span className="flex-1" />}
        {actions}
      </div>
      {bottom}
    </div>
  );
}

export function ShareHeader({ bright, onToggle }: { bright: boolean; onToggle: () => void }) {
  const { pop } = useDemo();
  return (
    <div className="flex h-19 shrink-0 items-center justify-between bg-surface px-4">
      <button
        type="button"
        aria-label="Back"
        title="Back"
        onClick={pop}
        className="grid size-11 place-items-center rounded-full bg-paper text-ink transition hover:bg-line active:scale-95"
      >
        <ArrowLeft className="size-5.5" />
      </button>
      <Wordmark height={36} tagline />
      <button
        type="button"
        aria-label={bright ? "Normal brightness" : "Full brightness"}
        aria-pressed={bright}
        title={bright ? "Normal brightness" : "Full brightness"}
        onClick={onToggle}
        className={`grid size-11 place-items-center rounded-full text-[#c98a12] transition active:scale-95 ${
          bright ? "bg-[#f5c76b]" : "bg-[#fdf1d8] hover:bg-[#fbe6bb]"
        }`}
      >
        <Sun className="size-5.5" fill="currentColor" />
      </button>
    </div>
  );
}

export function FolderTabs({ labels, index, onChange }: { labels: string[]; index: number; onChange: (i: number) => void }) {
  return (
    <div role="tablist" className="relative flex h-13 px-5">
      {labels.map((label, i) => {
        const on = i === index;
        return (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(i)}
            className={`try-folder relative flex-1 rounded-t-2xl text-[15.5px] transition-colors ${
              on ? "bg-paper font-bold text-ink" : "font-medium text-white/85 hover:text-white"
            }`}
            data-on={on || undefined}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export function SectionTitle({
  children,
  trailing,
  color = "text-muted",
  first = false,
}: {
  children: ReactNode;
  trailing?: ReactNode;
  color?: string;
  first?: boolean;
}) {
  return (
    <div className={`flex h-8 items-center pb-0 pl-1 ${first ? "mb-2" : "mt-6 mb-2"}`}>
      <h4 className={`flex-1 font-sans text-[13px] font-semibold ${color}`}>{children}</h4>
      {trailing}
    </div>
  );
}

export function Group({ children, indent = 16 }: { children: ReactNode; indent?: number }) {
  const items = Children.toArray(children).filter(Boolean);
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface">
      {items.map((child, i) => (
        <Fragment key={i}>
          {i > 0 && <div className="h-px bg-line" style={{ marginLeft: indent }} />}
          {child}
        </Fragment>
      ))}
    </div>
  );
}

type Variant = "primary" | "secondary" | "tonal" | "text";

export function AppButton({
  children,
  variant = "primary",
  icon,
  destructive = false,
  className = "",
  ...rest
}: {
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  destructive?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const styles: Record<Variant, string> = {
    primary: "h-13.5 bg-ink text-white hover:bg-ink-soft disabled:bg-line disabled:text-muted",
    secondary: `h-13.5 border border-line bg-surface hover:bg-paper ${destructive ? "text-[#d92d20]" : "text-ink"}`,
    tonal: "h-13.5 bg-brand-50 text-brand-500 hover:bg-[#d3eee0]",
    text: `h-11 hover:bg-brand-50 ${destructive ? "text-[#d92d20]" : "text-brand-500"}`,
  };
  return (
    <button
      type="button"
      className={`flex w-full items-center justify-center gap-2 rounded-[14px] px-4 text-[15px] font-bold tracking-[0.1px] transition active:scale-[0.99] disabled:cursor-not-allowed disabled:active:scale-100 ${styles[variant]} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}

export function ShareButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-14 w-full rounded-[18px] bg-brand-500 text-base font-bold text-white transition hover:bg-[#068a60] active:scale-[0.99]"
    >
      {children}
    </button>
  );
}

export function CircleButton({ label, children, onClick, className = "" }: { label: string; children: ReactNode; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`grid size-12 shrink-0 place-items-center rounded-full bg-white/8 text-white transition hover:bg-white/15 active:scale-95 ${className}`}
    >
      {children}
    </button>
  );
}

export function Checkbox({ checked, tone = "primary" }: { checked: boolean; tone?: "primary" | "sensitive" }) {
  const color = tone === "primary" ? "#059669" : "#ea7a0c";
  return (
    <span
      aria-hidden="true"
      className="grid size-4.5 shrink-0 place-items-center rounded-md border-[1.5px] transition"
      style={{
        borderColor: checked ? color : tone === "primary" ? "#5b6b80" : color,
        borderWidth: tone === "sensitive" && !checked ? 2 : undefined,
        background: checked ? color : "transparent",
      }}
    >
      {checked && <Check className="size-3.5 text-white" strokeWidth={3.5} />}
    </span>
  );
}

export function Chip({ children, selected, onClick }: { children: ReactNode; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`shrink-0 rounded-full border px-3.5 py-1.75 text-[13px] font-semibold whitespace-nowrap transition ${
        selected ? "border-ink bg-ink text-white" : "border-line bg-surface text-ink hover:border-ink/30"
      }`}
    >
      {children}
    </button>
  );
}

export function IconBadge({ children, tone = "brand", size = 40 }: { children: ReactNode; tone?: "brand" | "ink"; size?: number }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full ${tone === "brand" ? "bg-brand-50 text-brand-500" : "bg-ink text-white"}`}
      style={{ width: size, height: size }}
    >
      {children}
    </span>
  );
}

export function WhatsAppGlyph({ size = 16 }: { size?: number }) {
  return <MessageCircle aria-hidden="true" className="shrink-0 text-[#1fa855]" style={{ width: size, height: size }} />;
}

const GLYPHS: Record<FieldIcon, [typeof Phone, boolean]> = {
  name: [UserRound, true],
  owner: [UserRound, true],
  phone: [Phone, true],
  workPhone: [Phone, true],
  email: [Mail, true],
  workEmail: [Mail, true],
  address: [MapPin, true],
  designation: [BriefcaseBusiness, true],
  business: [Store, true],
  company: [Building2, false],
  pan: [CreditCard, false],
  gstin: [Receipt, false],
  website: [Globe, false],
  dob: [Cake, false],
  whatsapp: [MessageCircle, false],
  instagram: [AtSign, false],
  x: [AtSign, false],
};

export function MailFilled({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect x="2" y="4.5" width="20" height="15" rx="2.2" fill="currentColor" />
      <path d="m3.5 7 8.5 6 8.5-6" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FieldGlyph({ icon, className = "size-5.5 text-muted" }: { icon: FieldIcon; className?: string }) {
  const [Icon, filled] = GLYPHS[icon];
  if (icon === "email" || icon === "workEmail") return <MailFilled className={className} />;
  return filled ? (
    <Icon aria-hidden="true" className={className} fill="currentColor" stroke="white" strokeWidth={1.5} />
  ) : (
    <Icon aria-hidden="true" className={className} />
  );
}

export function Toast() {
  const { toast } = useDemo();
  if (!toast) return null;
  return (
    <div
      key={toast.id}
      role="status"
      className="try-toast absolute inset-x-3 bottom-24 z-60 rounded-[14px] bg-[#1b3354] px-4 py-3.5 text-sm leading-snug font-medium text-white shadow-lg"
    >
      {toast.text}
    </div>
  );
}

export function Dialog({ title, children, actions }: { title: string; children: ReactNode; actions: ReactNode }) {
  return (
    <div className="absolute inset-0 z-55 grid place-items-center bg-black/50 p-6">
      <div role="dialog" aria-modal="true" aria-label={title} className="try-pop w-full rounded-pass bg-surface p-6 text-ink shadow-2xl">
        <h4 className="text-xl font-bold tracking-[-0.3px]">{title}</h4>
        <div className="mt-4 text-sm font-medium text-muted">{children}</div>
        <div className="mt-6 flex flex-wrap justify-end gap-2">{actions}</div>
      </div>
    </div>
  );
}

export function TextButton({ children, className = "", ...rest }: { children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`rounded-[14px] px-3 py-2 text-[15px] font-bold text-brand-500 hover:bg-brand-50 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function FilledPill({ children, danger = false, ...rest }: { children: ReactNode; danger?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`rounded-[14px] px-5 py-2.5 text-[15px] font-bold text-white ${danger ? "bg-[#d92d20] hover:bg-[#b42318]" : "bg-ink hover:bg-ink-soft"}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Scroll({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`try-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain ${className}`}>{children}</div>;
}

export function Spinner({ size = 28, light = false }: { size?: number; light?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block animate-spin rounded-full border-[3px] ${light ? "border-white/25 border-t-white" : "border-ink/15 border-t-ink"}`}
      style={{ width: size, height: size }}
    />
  );
}
