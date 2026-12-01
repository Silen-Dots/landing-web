import { AVAILABLE_STORES, COMING_SOON } from "@/shared/config/stores";

export function StoreLinks({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
      {AVAILABLE_STORES.map((store) => (
        <a
          key={store.name}
          href={store.url}
          target="_blank"
          rel="noopener"
          className={`lift rounded-2xl px-5 py-3 text-sm font-bold ${
            onDark ? "bg-white text-ink hover:bg-mint" : "bg-ink text-white hover:bg-ink-soft"
          }`}
        >
          <span className="block text-xs font-semibold opacity-70">Get it on</span>
          {store.name}
        </a>
      ))}
      {COMING_SOON && (
        <p className={`text-sm font-semibold ${onDark ? "text-on-ink-muted" : "text-muted"}`}>{COMING_SOON}</p>
      )}
    </div>
  );
}
