import { siApple } from "simple-icons";
import { AVAILABLE_STORES, COMING_SOON, type StoreKey } from "@/shared/config/stores";

function PlayLogo({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="30 336.7 120.9 129.2" aria-hidden="true" className={`${className} shrink-0`}>
      <path fill="#FBBC04" d="M119.2 421.2c15.3-8.4 27-14.8 28-15.3 3.2-1.7 6.5-6.2 0-9.7-2.1-1.1-13.4-7.3-28-15.3l-20.1 20.2z" />
      <path fill="#EA4335" d="M99.1 401.1l-64.2 64.7c1.5.2 3.2-.2 5.2-1.3 4.2-2.3 48.8-26.7 79.1-43.3z" />
      <path fill="#34A853" d="M99.1 401.1l20.1-20.2s-74.6-40.7-79.1-43.1c-1.7-1-3.6-1.3-5.3-1z" />
      <path fill="#4285F4" d="M99.1 401.1l-64.3-64.3c-2.6.6-4.8 2.9-4.8 7.6v113.8c0 4.3 1.7 7.4 4.9 7.7z" />
    </svg>
  );
}

function AppleLogo({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} shrink-0 fill-current`}>
      <path d={siApple.path} />
    </svg>
  );
}

const LOGOS: Record<StoreKey, (props: { className?: string }) => React.JSX.Element> = {
  play: PlayLogo,
  apple: AppleLogo,
};

export function StoreLinks({
  onDark = false,
  large = false,
  className = "",
}: {
  onDark?: boolean;
  large?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center ${large ? "gap-4" : "gap-3"} ${className}`}>
      {AVAILABLE_STORES.map((store) => (
        <a
          key={store.key}
          href={store.url}
          target="_blank"
          rel="noopener"
          aria-label={`${store.lead} ${store.name}`}
          className={`lift inline-flex items-center rounded-2xl bg-black text-white ${
            large ? "store-shine gap-4 py-4 pr-8 pl-6" : "gap-3 py-2.5 pr-5 pl-4"
          } ${onDark ? "ring-1 ring-white/30 hover:ring-white/60" : "hover:bg-ink"}`}
        >
          {LOGOS[store.key]({ className: large ? "size-10" : "size-7" })}
          <span className="text-left leading-tight">
            <span className={`block font-medium opacity-80 ${large ? "text-sm" : "text-[0.7rem]"}`}>{store.lead}</span>
            <span className={`block font-semibold tracking-tight ${large ? "text-2xl" : "text-lg"}`}>{store.name}</span>
          </span>
        </a>
      ))}
      {COMING_SOON && (
        <p className={`text-sm font-semibold ${onDark ? "text-on-ink-muted" : "text-muted"}`}>{COMING_SOON}</p>
      )}
    </div>
  );
}
