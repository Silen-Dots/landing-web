import { House, ScanLine, Store, User, Users } from "lucide-react";
import { useDemo, type Tab } from "../demoContext";

const ITEMS: { tab: Tab; label: string; Icon: typeof House }[] = [
  { tab: "home", label: "Home", Icon: House },
  { tab: "personal", label: "Personal", Icon: User },
  { tab: "business", label: "Business", Icon: Store },
  { tab: "contacts", label: "Contacts", Icon: Users },
];

export function BottomNav() {
  const { tab, setTab, push } = useDemo();
  const item = ({ tab: key, label, Icon }: (typeof ITEMS)[number]) => {
    const active = tab === key;
    return (
      <button
        key={key}
        type="button"
        aria-current={active ? "page" : undefined}
        onClick={() => setTab(key)}
        className="flex h-16 flex-1 p-1"
      >
        <span
          className={`flex size-full flex-col items-center justify-center gap-0.5 rounded-xl text-[11.5px] transition-colors duration-200 ${
            active ? "bg-white/10 font-bold text-mint" : "font-medium text-white"
          }`}
        >
          <Icon className="size-5.25" />
          {label}
        </span>
      </button>
    );
  };
  return (
    <nav aria-label="App tabs" className="absolute inset-x-0 bottom-0 z-20 pt-3.5">
      <div className="flex items-center rounded-t-pass bg-[#122542] px-2 pt-2 pb-2">
        {ITEMS.slice(0, 2).map(item)}
        <span className="w-19.5 shrink-0" />
        {ITEMS.slice(2).map(item)}
      </div>
      <button
        type="button"
        aria-label="Scan QR code"
        title="Scan QR code"
        onClick={() => push({ name: "scan" })}
        className="try-fab absolute top-0 left-1/2 grid size-16.5 -translate-x-1/2 place-items-center rounded-full border-4 border-[#122542] bg-brand-500 text-white shadow-[0_6px_18px_rgba(5,150,105,0.45)] transition hover:bg-[#068a60] active:scale-95"
      >
        <ScanLine className="size-7.5" />
      </button>
    </nav>
  );
}
