import appStoreBadge from "@/assets/badges/app-store-badge.svg";
import googlePlayBadge from "@/assets/badges/google-play-badge.png";
import { AVAILABLE_STORES, COMING_SOON, type StoreKey } from "@/shared/config/stores";

const BADGES: Record<StoreKey, { src: string; ratio: number }> = {
  play: { src: googlePlayBadge, ratio: 564 / 168 },
  apple: { src: appStoreBadge, ratio: 119.66407 / 40 },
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
  const height = large ? 56 : 44;
  return (
    <div className={`flex flex-wrap items-center ${large ? "gap-3 sm:gap-4" : "gap-3"} ${className}`}>
      {AVAILABLE_STORES.map((store) => (
        <a
          key={store.key}
          href={store.url}
          target="_blank"
          rel="noopener"
          className="inline-block rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <img
            src={BADGES[store.key].src}
            alt={`${store.lead} ${store.name}`}
            width={Math.round(height * BADGES[store.key].ratio)}
            height={height}
            draggable={false}
            className={`block max-w-none ${large ? "max-sm:h-11 max-sm:w-auto tiny:h-12 tiny:w-auto" : ""}`}
          />
        </a>
      ))}
      {COMING_SOON && (
        <p className={`text-sm font-semibold ${onDark ? "text-on-ink-muted" : "text-muted"}`}>{COMING_SOON}</p>
      )}
    </div>
  );
}
