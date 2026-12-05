import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { DemoContext, type ActivityEntry, type DemoApi, type DemoEvent, type DemoState } from "./demoContext";
import { EDITABLE, SAMPLE_CONTACTS, SAMPLE_DETAILS, type DetailKey } from "./data";

const initial = (): DemoState => ({
  tab: "home",
  stack: [],
  details: SAMPLE_DETAILS,
  contacts: SAMPLE_CONTACTS,
  toast: null,
  menuOpen: false,
  activity: SEED_ACTIVITY,
  appLock: false,
});

const SEED_ACTIVITY: ActivityEntry[] = [
  { id: 2, kind: "saved", text: "You saved Aarav Sharma", day: "28 Nov 2026", time: "18:42" },
  { id: 1, kind: "created", text: "You added your details", day: "14 Nov 2026", time: "09:15" },
];

const clock = () => {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
};

const logged = (s: DemoState, kind: ActivityEntry["kind"], text: string, changes?: string[]): ActivityEntry[] => [
  { id: Date.now(), kind, text, day: "Today", time: clock(), changes },
  ...s.activity,
];

export function DemoProvider({
  children,
  onEvent,
  resetKey,
}: {
  children: ReactNode;
  onEvent: (event: DemoEvent) => void;
  resetKey: number;
}) {
  const [state, setState] = useState(initial);
  const [seenReset, setSeenReset] = useState(resetKey);
  const toastTimer = useRef(0);

  if (seenReset !== resetKey) {
    setSeenReset(resetKey);
    setState(initial());
  }

  const say = useCallback((text: string) => {
    window.clearTimeout(toastTimer.current);
    setState((s) => ({ ...s, toast: { id: Date.now(), text } }));
    toastTimer.current = window.setTimeout(() => setState((s) => ({ ...s, toast: null })), 2800);
  }, []);

  const api = useMemo<DemoApi>(
    () => ({
      ...state,
      top: state.stack.at(-1) ?? null,
      setTab: (tab) => setState((s) => ({ ...s, tab, stack: [] })),
      push: (screen) => setState((s) => ({ ...s, stack: [...s.stack, screen] })),
      replace: (screen) => setState((s) => ({ ...s, stack: [...s.stack.slice(0, -1), screen] })),
      pop: () => setState((s) => ({ ...s, stack: s.stack.slice(0, -1) })),
      goHome: (tab = "home") => setState((s) => ({ ...s, tab, stack: [] })),
      say,
      saveContact: (contact) => {
        const exists = state.contacts.some((c) => c.id === contact.id);
        if (!exists)
          setState((s) => ({ ...s, contacts: [contact, ...s.contacts], activity: logged(s, "saved", `You saved ${contact.name}`) }));
        return !exists;
      },
      saveDetails: (changes) =>
        setState((s) => {
          const details = { ...s.details };
          const changed: string[] = [];
          for (const [key, value] of Object.entries(changes) as [DetailKey, string][]) {
            if (details[key] !== value) changed.push(EDITABLE.find((e) => e.key === key)?.label ?? key);
            details[key] = value;
          }
          if (changed.length === 0) return s;
          return { ...s, details, activity: logged(s, "updated", "You updated your details", changed) };
        }),
      emit: onEvent,
      setMenu: (open) => setState((s) => ({ ...s, menuOpen: open })),
      openPage: (page) => setState((s) => ({ ...s, menuOpen: false, stack: [...s.stack, { name: "menu", page }] })),
      setAppLock: (on) => setState((s) => ({ ...s, appLock: on })),
      signOut: () => {
        setState(initial());
        say("Signed out. On a real phone this erases SilenDot’s data. Here, the sample details are back.");
      },
    }),
    [state, say, onEvent],
  );

  return <DemoContext.Provider value={api}>{children}</DemoContext.Provider>;
}
