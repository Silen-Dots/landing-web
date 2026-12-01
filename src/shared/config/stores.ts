export interface Store {
  name: string;
  platform: string;
  url: string;
}

const STORES = [
  { name: "Google Play", platform: "Android", url: import.meta.env.VITE_PLAY_STORE_URL?.trim() ?? "" },
  { name: "App Store", platform: "iPhone", url: import.meta.env.VITE_APP_STORE_URL?.trim() ?? "" },
];

export const AVAILABLE_STORES: Store[] = STORES.filter((s) => s.url);

const PENDING = STORES.filter((s) => !s.url).map((s) => s.platform);

export const COMING_SOON = PENDING.length ? `Coming soon to ${PENDING.join(" and ")}` : null;

export const IS_RELEASED = AVAILABLE_STORES.length > 0;
