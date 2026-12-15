import { Clock } from "lucide-react";
import appStoreBadge from "@/assets/badges/app-store-badge.svg";
import googlePlayBadge from "@/assets/badges/google-play-badge.png";
import { AVAILABLE_STORES, COMING_SOON, type StoreKey } from "@/shared/config/stores";

const BADGES: Record<StoreKey, { src: string; ratio: number }> = {
  play: { src: googlePlayBadge, ratio: 564 / 168 },
  apple: { src: appStoreBadge, ratio: 119.66407 / 40 },
};

export function StoreLinks({
  large = false,
  className = "",
}: {
  large?: boolean;
  className?: string;
}) {
  const height = large ? 56 : 44;
  return (
    <div className={`flex flex-wrap items-center ${large ? "gap-3 sm:gap-4" : "gap-3"} ${className}`}>
      {AVAILABLE_STORES.map((store) => {
        const badge = (
          <img
            src={BADGES[store.key].src}
            alt={`${store.lead} ${store.name}`}
            width={Math.round(height * BADGES[store.key].ratio)}
            height={height}
            draggable={false}
            className={`block max-w-none ${large ? "max-sm:h-11 max-sm:w-auto tiny:h-12 tiny:w-auto" : ""}`}
          />
        );
        return (
          <a
            key={store.key}
            href={store.url}
            target="_blank"
            rel="noopener"
            className="inline-block rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {badge}
          </a>
        );
      })}
      {COMING_SOON && (
        <span
          className={`inline-flex cursor-default items-center gap-2 rounded-full bg-[#f5c76b] font-bold whitespace-nowrap text-ink shadow-[0_10px_24px_-12px_rgba(11,37,69,0.55)] ring-1 ring-[#e9b44c] select-none ${large ? "h-14 px-7 text-lg max-sm:h-11 max-sm:px-5 max-sm:text-base" : "h-11 px-5 text-base"}`}
        >
          <Clock aria-hidden="true" className={large ? "size-5" : "size-4"} strokeWidth={2.5} />
          {COMING_SOON}
        </span>
      )}
    </div>
  );
}
