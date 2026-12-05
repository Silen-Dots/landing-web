import {
  ArrowLeft,
  AtSign,
  BriefcaseBusiness,
  Building2,
  Check,
  CreditCard,
  House,
  IdCard,
  Mail,
  Phone,
  Receipt,
  Store,
  Sun,
  User,
} from "lucide-react";
import { Children, Fragment, type ButtonHTMLAttributes, type ReactNode } from "react";
import { siGithub, siInstagram, siWhatsapp, siX } from "simple-icons";
import { WordmarkText } from "@/shared/components/BrandMark";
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

export function StatusBar() {
  return (
    <div aria-hidden="true" className="relative flex h-7 shrink-0 items-center justify-between px-6 text-[0.7rem] font-semibold text-white">
      <span>9:41</span>
      <span className="absolute top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-[#0a0b0d] ring-1 ring-[#2a2d33]" />
      <span className="flex items-center gap-1">
        <span className="flex h-2.5 items-end gap-px">
          {[4, 6, 8, 10].map((h) => (
            <span key={h} className="w-0.75 rounded-sm bg-white" style={{ height: h }} />
          ))}
        </span>
        <span className="ml-1 h-2.5 w-5 rounded-[3px] border border-white/80 p-px">
          <span className="block h-full w-3/4 rounded-[1px] bg-white" />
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
  leading,
  actions,
  bottom,
}: {
  title?: ReactNode;
  back?: boolean;
  leading?: ReactNode;
  actions?: ReactNode;
  bottom?: ReactNode;
}) {
  const { pop } = useDemo();
  return (
    <div className="relative shrink-0 overflow-hidden bg-[#122542] text-white">
      <span aria-hidden="true" className="pointer-events-none absolute top-3 left-[62%] -translate-x-1/2 opacity-[0.07]">
        <WordmarkText size={26} onDark />
      </span>
      <div className="relative flex h-14 items-center gap-1 px-1.5">
        {leading ??
          (back ? (
            <IconButton label="Back" onClick={pop}>
              <ArrowLeft className="size-5.5" />
            </IconButton>
          ) : null)}
        <h3 className={`min-w-0 flex-1 truncate font-display text-xl font-bold tracking-[-0.3px] ${back || leading ? "pl-2" : "pl-3.5"}`}>
          {title}
        </h3>
        {actions}
      </div>
      {bottom}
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

export function ShareBack() {
  const { pop } = useDemo();
  return (
    <CircleButton label="Back" onClick={pop}>
      <ArrowLeft className="size-6" />
    </CircleButton>
  );
}

export function BrightnessButton({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      aria-label={on ? "Normal brightness" : "Full brightness"}
      aria-pressed={on}
      title={on ? "Normal brightness" : "Full brightness"}
      onClick={onToggle}
      className={`grid size-12 shrink-0 place-items-center rounded-full transition active:scale-95 ${
        on ? "bg-[#f5c76b]/30 text-[#ffd27a]" : "bg-white/12 text-[#f5c76b] hover:bg-white/20"
      }`}
    >
      <Sun className="size-6" />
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

export function Switch({ on }: { on: boolean }) {
  return (
    <span aria-hidden="true" className={`relative h-8 w-13 shrink-0 rounded-full transition ${on ? "bg-brand-500" : "bg-line"}`}>
      <span className={`absolute top-1 size-6 rounded-full bg-white shadow transition-all ${on ? "left-6" : "left-1"}`} />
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

export function Brand({ icon, size = 18, color }: { icon: { path: string; title: string; hex: string }; size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill={color ?? `#${icon.hex}`} className="shrink-0">
      <path d={icon.path} />
    </svg>
  );
}

export function LinkedInMark({ size = 18 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-[3px] bg-[#0a66c2] leading-none font-extrabold text-white"
      style={{ width: size, height: size, fontSize: size * 0.55 }}
    >
      in
    </span>
  );
}

export function WhatsAppMark({ size = 14 }: { size?: number }) {
  return <Brand icon={siWhatsapp} size={size} color="#25d366" />;
}

export function FieldGlyph({ icon, className = "size-5.5 text-muted" }: { icon: FieldIcon; className?: string }) {
  switch (icon) {
    case "linkedin":
      return <LinkedInMark size={22} />;
    case "github":
      return <Brand icon={siGithub} size={22} />;
    case "instagram":
      return <Brand icon={siInstagram} size={22} color="#e1306c" />;
    case "x":
      return <Brand icon={siX} size={22} />;
  }
  const Icon = {
    name: IdCard,
    phone: Phone,
    email: AtSign,
    address: House,
    designation: BriefcaseBusiness,
    company: Building2,
    workEmail: Mail,
    pan: CreditCard,
    business: Store,
    gstin: Receipt,
    owner: User,
  }[icon];
  return <Icon className={className} />;
}

export function Toast() {
  const { toast } = useDemo();
  if (!toast) return null;
  return (
    <div
      key={toast.id}
      role="status"
      className="try-toast absolute inset-x-3 bottom-24 z-60 rounded-[14px] bg-ink px-4 py-3.5 text-sm leading-snug font-medium text-white shadow-lg"
    >
      {toast.text}
    </div>
  );
}

export function Dialog({ title, children, actions }: { title: string; children: ReactNode; actions: ReactNode }) {
  return (
    <div className="absolute inset-0 z-55 grid place-items-center bg-black/50 p-6">
      <div role="dialog" aria-modal="true" aria-label={title} className="try-pop w-full rounded-pass bg-surface p-6 text-ink shadow-2xl">
        <h4 className="font-display text-xl font-bold tracking-[-0.3px]">{title}</h4>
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
