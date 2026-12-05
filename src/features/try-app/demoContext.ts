import { createContext, useContext } from "react";
import type { Contact, Details, PresetId } from "./data";

export type Tab = "home" | "personal" | "business" | "contacts";

export type Screen =
  | { name: "qr"; preset: PresetId }
  | { name: "qr"; keys: string[] }
  | { name: "barcode"; keys: string[]; source: "personal" | "business"; heading?: string; subject?: string; from: BarcodeFrom }
  | { name: "pick"; format: "live" | "barcode" }
  | { name: "scan" }
  | { name: "scanned" }
  | { name: "shop" }
  | { name: "contact"; id: string }
  | { name: "edit" }
  | { name: "menu"; page: MenuPage };

export type BarcodeFrom = "counter" | "shop" | "custom";

export type MenuPage = "history" | "legal" | "learn" | "support" | "feedback" | "settings";

export interface ActivityEntry {
  id: number;
  kind: "created" | "updated" | "saved";
  text: string;
  day: string;
  time: string;
  changes?: string[];
}

export type DemoEvent = "shared" | "counter-done" | "shop-barcode" | "contact-saved" | "custom-shared";

export interface DemoState {
  tab: Tab;
  stack: Screen[];
  details: Details;
  contacts: Contact[];
  toast: { id: number; text: string } | null;
  menuOpen: boolean;
  activity: ActivityEntry[];
  appLock: boolean;
}

export interface DemoApi extends DemoState {
  top: Screen | null;
  setTab: (tab: Tab) => void;
  push: (screen: Screen) => void;
  replace: (screen: Screen) => void;
  pop: () => void;
  goHome: (tab?: Tab) => void;
  say: (text: string) => void;
  saveContact: (contact: Contact) => boolean;
  saveDetails: (changes: Partial<Details>) => void;
  emit: (event: DemoEvent) => void;
  setMenu: (open: boolean) => void;
  openPage: (page: MenuPage) => void;
  setAppLock: (on: boolean) => void;
  signOut: () => void;
}

export const DemoContext = createContext<DemoApi | null>(null);

export function useDemo() {
  const api = useContext(DemoContext);
  if (!api) throw new Error("useDemo needs DemoProvider");
  return api;
}

export const firstName = (details: Details) => details.name.trim().split(/\s+/)[0] ?? "";
