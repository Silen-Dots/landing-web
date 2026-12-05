import { CircleCheck, Circle, RotateCcw, ShieldCheck } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { SimpleHeader } from "@/shared/components/SimpleHeader";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { StoreLinks } from "@/shared/components/StoreLinks";
import { IS_RELEASED } from "@/shared/config/stores";
import { DemoApp } from "../components/DemoApp";
import { useDemo, type DemoEvent, type Screen, type Tab } from "../demoContext";
import { DemoProvider } from "../demoState";

interface Task {
  event: DemoEvent;
  title: string;
  steps: string;
  start: { tab: Tab; screen?: Screen };
}

const TASKS: Task[] = [
  {
    event: "counter-done",
    title: "Pay at a billing counter",
    steps: "Billing Counter → Individual. Flip through the barcodes, then tap Done scanning.",
    start: { tab: "home" },
  },
  {
    event: "shared",
    title: "Share your number with a friend",
    steps: "Identity Hub → Personal → Show QR code. When Ravi scans it, tap the number his screen shows.",
    start: { tab: "home" },
  },
  {
    event: "shop-barcode",
    title: "Answer a shop’s counter QR",
    steps: "Tap the green scan button → Shop counter QR → Show barcode.",
    start: { tab: "home", screen: { name: "scan" } },
  },
  {
    event: "contact-saved",
    title: "Save someone you just met",
    steps: "Scan → A friend’s QR → Save to SilenDot App. Then find Ravi in Contacts.",
    start: { tab: "home", screen: { name: "scan" } },
  },
  {
    event: "custom-shared",
    title: "Pick exactly what to share",
    steps: "Identity Hub → Custom. Tick only the details you want, tap Continue, then Show QR code.",
    start: { tab: "home", screen: { name: "pick", format: "live" } },
  },
];

function TaskList({ done }: { done: Set<DemoEvent> }) {
  const { goHome, push } = useDemo();
  const begin = (task: Task) => {
    goHome(task.start.tab);
    if (task.start.screen) push(task.start.screen);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      document.getElementById("phone")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  return (
    <ol className="space-y-3">
      {TASKS.map((task, i) => {
        const finished = done.has(task.event);
        return (
          <li
            key={task.event}
            className={`rounded-2xl border p-4 transition ${finished ? "border-brand-500/40 bg-brand-50" : "border-line bg-surface"}`}
          >
            <div className="flex items-start gap-3">
              {finished ? (
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-brand-500" aria-label="Done" />
              ) : (
                <Circle className="mt-0.5 size-5 shrink-0 text-line" aria-label="Not done yet" />
              )}
              <div className="min-w-0 flex-1">
                <h3 className="font-sans text-base font-bold text-ink">
                  {i + 1}. {task.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{task.steps}</p>
              </div>
              <button
                type="button"
                onClick={() => begin(task)}
                className="shrink-0 rounded-full border border-ink/15 px-3 py-1.5 text-xs font-bold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
              >
                {finished ? "Again" : "Start"}
              </button>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function TryAppPage() {
  const [done, setDone] = useState<Set<DemoEvent>>(new Set());
  const [resetKey, setResetKey] = useState(0);
  const onEvent = useCallback((event: DemoEvent) => setDone((d) => (d.has(event) ? d : new Set(d).add(event))), []);

  useEffect(() => {
    document.title = "Try SilenDot in your browser";
  }, []);

  const reset = () => {
    setDone(new Set());
    setResetKey((k) => k + 1);
  };

  return (
    <div className="min-h-svh bg-paper">
      <SimpleHeader />
      <DemoProvider onEvent={onEvent} resetKey={resetKey}>
        <main className="mx-auto grid max-w-6xl gap-10 px-5 pt-6 pb-20 sm:px-8 lg:grid-cols-[1fr_auto] lg:gap-x-16 lg:gap-y-0 lg:pt-10">
          <div className="lg:col-start-1 lg:pt-4">
            <p className="text-sm font-bold tracking-wide text-brand-500 uppercase">Live demo</p>
            <h1 className="mt-3 max-w-[16ch] text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Try SilenDot before you install it.
            </h1>
            <p className="mt-5 max-w-136 text-lg leading-relaxed text-muted">
              These are the app’s screens, rebuilt to run in your browser with sample details for Asha. Tap around, or
              work through the five things people do with it most.
            </p>
            <p className="mt-4 flex max-w-136 items-start gap-2 text-sm text-muted">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-500" />
              Nothing you type or tap here leaves this tab. The QR code is a sample and holds no details.
            </p>
          </div>

          <div id="phone" className="scroll-mt-20 lg:sticky lg:top-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <DemoApp />
            <p className="mt-4 text-center text-xs text-muted">Sample details only. Phone numbers and IDs are made up.</p>
          </div>

          <div className="lg:col-start-1">
            <div className="mt-2 flex items-center justify-between lg:mt-10">
              <h2 className="text-xl font-bold text-ink">
                Things to try <span className="font-sans text-base font-semibold text-muted">({done.size} of {TASKS.length})</span>
              </h2>
              <button
                type="button"
                onClick={reset}
                className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold text-muted hover:bg-surface hover:text-ink"
              >
                <RotateCcw className="size-4" /> Reset demo
              </button>
            </div>
            <div className="mt-4">
              <TaskList done={done} />
            </div>
            {done.size === TASKS.length && (
              <p className="mt-5 rounded-2xl bg-ink p-4 text-sm font-semibold text-white">
                That’s the core of SilenDot. On your phone it works the same way, offline, with your own details.
              </p>
            )}

            <div className="mt-10 rounded-3xl border border-line bg-surface p-6">
              <h2 className="text-xl font-bold text-ink">{IS_RELEASED ? "Like it? Get the app." : "Coming soon to Android and iPhone."}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                No account needed. Your details stay on your phone and the counter needs no internet.
              </p>
              {IS_RELEASED && <StoreLinks className="mt-5" />}
            </div>
          </div>
        </main>
      </DemoProvider>
      <SiteFooter />
    </div>
  );
}
