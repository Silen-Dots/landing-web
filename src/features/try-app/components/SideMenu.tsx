import { ArrowLeftRight, ArrowUpRight, ChevronRight, DatabaseBackup, GraduationCap, Headset, History, Mail, Pencil, Phone, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Wordmark } from "@/shared/components/BrandMark";
import { COMPANY } from "@/shared/config/links";
import { useDemo, type MenuPage } from "../demoContext";
import { AppButton, Dialog, FilledPill, TextButton } from "./ui";

const ITEMS: { page: MenuPage; label: string; Icon: typeof History }[] = [
  { page: "history", label: "Activity log", Icon: History },
  { page: "learn", label: "Learn to use", Icon: GraduationCap },
  { page: "backup", label: "Backup", Icon: DatabaseBackup },
  { page: "transfer", label: "Transfer", Icon: ArrowLeftRight },
  { page: "support", label: "Contact us", Icon: Headset },
];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function SideMenu() {
  const { menuOpen, setMenu, openPage, details, setTab, signOut } = useDemo();
  const [confirm, setConfirm] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    panel.current?.querySelector<HTMLElement>("button")?.focus({ focusVisible: false } as FocusOptions);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, setMenu]);

  return (
    <div className={`absolute inset-0 z-45 ${menuOpen ? "" : "pointer-events-none"}`} aria-hidden={!menuOpen}>
      <button
        type="button"
        aria-label="Close menu"
        tabIndex={-1}
        onClick={() => setMenu(false)}
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!menuOpen}
        className={`absolute inset-y-0 left-0 flex w-[82%] flex-col rounded-r-2xl bg-paper pt-7 shadow-2xl transition-transform duration-300 ease-out ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-center px-4 pt-5 pb-5">
          <Wordmark height={38} tagline />
        </div>

        <div className="px-3">
          <button
            type="button"
            onClick={() => {
              setMenu(false);
              setTab("personal");
            }}
            className="relative w-full rounded-[20px] bg-[#122542] p-5 text-left text-white transition hover:bg-ink-soft active:scale-[0.99]"
          >
            <Pencil aria-hidden="true" className="absolute top-4 right-4 size-4.5 text-mint" />
            <span className="flex items-center gap-3">
              <span className="rounded-full border-[2.5px] border-mint p-0.75">
                <span className="grid size-15 place-items-center rounded-full bg-brand-50 text-xl font-bold text-[#047857]">
                  {initials(details.name)}
                </span>
              </span>
              <span className="line-clamp-2 min-w-0 flex-1 pr-4 text-xl font-bold tracking-[-0.3px]">{details.name}</span>
            </span>
            <span className="mt-4 flex flex-col gap-2 text-sm font-medium text-on-ink-muted">
              <span className="flex items-center gap-2 truncate">
                <Phone className="size-4.5 shrink-0 text-mint" /> {details.phone}
              </span>
              <span className="flex items-center gap-2 truncate">
                <Mail className="size-4.5 shrink-0 text-mint" /> {details.email}
              </span>
            </span>
          </button>
        </div>

        <div className="try-scroll min-h-0 flex-1 overflow-y-auto px-3 pt-3">
          <ul className="overflow-hidden rounded-[20px] border border-line bg-surface">
            {ITEMS.map(({ page, label, Icon }, i) => (
              <li key={page} className="relative">
                {i > 0 && <span aria-hidden="true" className="absolute top-0 right-0 left-17 h-px bg-line" />}
                <button
                  type="button"
                  onClick={() => openPage(page)}
                  className="flex min-h-15 w-full items-center gap-4 px-4 py-2.5 text-left transition hover:bg-paper/70"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-500">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex-1 text-[15.5px] font-bold text-ink">{label}</span>
                  <ChevronRight className="size-6 text-muted" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-3 pt-3 pb-4">
          <AppButton variant="secondary" destructive icon={<Trash2 className="size-4.5" />} onClick={() => setConfirm(true)}>
            Erase my data
          </AppButton>
          <p className="mt-4 flex justify-center gap-2 text-[13px] font-semibold text-muted">
            <Link to="/privacy" className="flex items-center gap-1 hover:text-ink">
              Privacy Policy
              <ArrowUpRight className="size-3.5" />
            </Link>
            <span aria-hidden="true">•</span>
            <Link to="/terms" className="flex items-center gap-1 hover:text-ink">
              Terms of Use
              <ArrowUpRight className="size-3.5" />
            </Link>
          </p>
          <p className="mt-3 text-center text-[12px] font-medium tracking-wide text-muted">
            Product by{" "}
            <a href={COMPANY.url} className="font-semibold text-ink underline-offset-2 hover:underline">
              {COMPANY.name}
            </a>
          </p>
          <p className="mt-0.5 text-center text-[12px] font-medium text-muted">Version 1.0.0</p>
        </div>
      </div>

      {confirm && (
        <Dialog
          title="Erase my data?"
          actions={
            <>
              <TextButton onClick={() => setConfirm(false)}>Cancel</TextButton>
              <TextButton
                onClick={() => {
                  setConfirm(false);
                  openPage("backup");
                }}
              >
                Back up first
              </TextButton>
              <FilledPill
                danger
                onClick={() => {
                  setConfirm(false);
                  signOut();
                }}
              >
                Erase my data
              </FilledPill>
            </>
          }
        >
          <p>
            Everything SilenDot keeps on this phone will be deleted. This can’t be undone.
          </p>
        </Dialog>
      )}
    </div>
  );
}
