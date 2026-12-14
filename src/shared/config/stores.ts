export const APP_ID = "com.silendot.app";

export type StoreKey = "play" | "apple";

export interface Store {
  key: StoreKey;
  name: string;
  lead: string;
  platform: string;
  url: string;
}

const PLAY_URL = `https://play.google.com/store/apps/details?id=${APP_ID}`;
const APP_STORE_URL = "https://apps.apple.com/app/silendot";

const STORES: Store[] = [
  {
    key: "play",
    name: "Google Play",
    lead: "Get it on",
    platform: "Android",
    url: import.meta.env.VITE_PLAY_STORE_URL?.trim() || PLAY_URL,
  },
  {
    key: "apple",
    name: "App Store",
    lead: "Download on the",
    platform: "iPhone",
    url: import.meta.env.VITE_APP_STORE_URL?.trim() || APP_STORE_URL,
  },
];

export const AVAILABLE_STORES: Store[] = STORES.filter((s) => s.url);

const PENDING = STORES.filter((s) => !s.url).map((s) => s.platform);

export const COMING_SOON = PENDING.length ? `Coming soon to ${PENDING.join(" and ")}` : null;

export const IS_RELEASED = AVAILABLE_STORES.length > 0;

export const STORES_OPEN = false;

export const SHOWS_STORE = (key: StoreKey) => AVAILABLE_STORES.some((s) => s.key === key);
