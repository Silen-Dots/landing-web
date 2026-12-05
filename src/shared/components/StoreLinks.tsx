import { siApple, siGoogleplay } from "simple-icons";
import { AVAILABLE_STORES, COMING_SOON, type StoreKey } from "@/shared/config/stores";

const LOGOS: Record<StoreKey, { path: string }> = {
  play: siGoogleplay,
  apple: siApple,
};

export function StoreLinks({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {AVAILABLE_STORES.map((store) => (
        <a
          key={store.key}
          href={store.url}
          target="_blank"
          rel="noopener"
          aria-label={`${store.lead} ${store.name}`}
          className={`lift inline-flex items-center gap-3 rounded-2xl bg-black py-2.5 pr-5 pl-4 text-white ${
            onDark ? "ring-1 ring-white/30 hover:ring-white/60" : "hover:bg-ink"
          }`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 shrink-0 fill-current">
            <path d={LOGOS[store.key].path} />
          </svg>
          <span className="text-left leading-tight">
            <span className="block text-[0.7rem] font-medium opacity-80">{store.lead}</span>
            <span className="block text-lg font-semibold tracking-tight">{store.name}</span>
          </span>
        </a>
      ))}
      {COMING_SOON && (
        <p className={`text-sm font-semibold ${onDark ? "text-on-ink-muted" : "text-muted"}`}>{COMING_SOON}</p>
      )}
    </div>
  );
}
