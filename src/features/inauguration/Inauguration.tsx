import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Scissors } from "lucide-react";
import { Wordmark } from "@/shared/components/BrandMark";
import { prefersMotion } from "@/shared/motion/prefersMotion";
import { createConfetti } from "./confetti";
import "./inauguration.css";

type Phase = "idle" | "count" | "cut" | "open" | "done";

const TICK_MS = 850;
const OPEN_AFTER_CUT_MS = 700;
const LIVE_AFTER_OPEN_MS = 900;
const DONE_AFTER_OPEN_MS = 7000;
const SEGMENTS = 20;

function RibbonHalf({ side }: { side: "l" | "r" }) {
  let chain: ReactNode = null;
  for (let i = SEGMENTS - 1; i >= 0; i--) {
    chain = (
      <span className={i === SEGMENTS - 1 ? "ina-seg ina-seg-tip" : "ina-seg"} style={{ "--i": i } as CSSProperties}>
        {chain}
      </span>
    );
  }
  return (
    <div className={`ina-rib ina-rib-${side}`} aria-hidden="true">
      {chain}
      <span className="ina-sheen" />
    </div>
  );
}

export function Inauguration({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [count, setCount] = useState(3);
  const [live, setLive] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const knot = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const confetti = useRef<ReturnType<typeof createConfetti> | null>(null);
  const done = useRef(onDone);

  useEffect(() => {
    done.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const root = document.documentElement;
    window.scrollTo({ top: 0, behavior: "instant" });
    root.style.overflow = "hidden";
    if (canvas.current) confetti.current = createConfetti(canvas.current);
    const pending = timers.current;
    return () => {
      root.style.overflow = "";
      pending.forEach(window.clearTimeout);
      confetti.current?.destroy();
    };
  }, []);

  useLayoutEffect(() => {
    const place = () => {
      const rect = knot.current?.getBoundingClientRect();
      if (rect) overlay.current?.style.setProperty("--ina-knot-y", `${rect.top + rect.height / 2}px`);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, []);

  const at = (ms: number, run: () => void) => {
    timers.current.push(window.setTimeout(run, ms));
  };

  const open = () => {
    setPhase("open");
    document.documentElement.style.overflow = "";
    document.querySelector("main")?.animate(
      [
        { transform: "scale(0.94)", filter: "blur(8px)", opacity: 0.5 },
        { transform: "none", filter: "none", opacity: 1 },
      ],
      { duration: 1600, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );
    at(LIVE_AFTER_OPEN_MS, () => setLive(true));
    at(DONE_AFTER_OPEN_MS - 900, () => setLive(false));
    at(DONE_AFTER_OPEN_MS, () => {
      setPhase("done");
      done.current();
    });
  };

  const cut = () => {
    setPhase("cut");
    const fx = confetti.current;
    const rect = button.current?.getBoundingClientRect();
    if (fx && rect) {
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const w = window.innerWidth;
      const h = window.innerHeight;
      fx.burst(x, y, 220);
      at(OPEN_AFTER_CUT_MS - 120, () => {
        fx.cannon(-10, h + 10, -Math.PI / 3, 110);
        fx.cannon(w + 10, h + 10, (-2 * Math.PI) / 3, 110);
      });
      at(OPEN_AFTER_CUT_MS + 500, () => fx.rain(150));
    }
    at(OPEN_AFTER_CUT_MS, open);
  };

  const start = () => {
    if (phase !== "idle") return;
    if (!prefersMotion()) {
      open();
      return;
    }
    setPhase("count");
    setCount(3);
    at(TICK_MS, () => setCount(2));
    at(TICK_MS * 2, () => setCount(1));
    at(TICK_MS * 3, cut);
  };

  return (
    <div
      ref={overlay}
      className="ina"
      data-phase={phase}
      data-live={live ? "" : undefined}
      data-lenis-prevent
      role="dialog"
      aria-modal={phase === "idle" || phase === "count"}
      aria-label="SilenDot launch"
    >
      <div className="ina-door ina-door-l" aria-hidden="true" />
      <div className="ina-door ina-door-r" aria-hidden="true" />
      <div className="ina-spot" aria-hidden="true" />
      <RibbonHalf side="l" />
      <RibbonHalf side="r" />

      <div className="ina-stage">
        <p className="ina-eyebrow">Welcome to the launch of</p>
        <div className="ina-logo">
          <Wordmark height={140} tagline onDark />
        </div>

        <div ref={knot} className="ina-knot-row">
          <div className="ina-bow" aria-hidden="true">
            <span className="ina-tail ina-tail-l" />
            <span className="ina-tail ina-tail-r" />
            <span className="ina-loop ina-loop-l" />
            <span className="ina-loop ina-loop-r" />
          </div>

          <button ref={button} type="button" className="ina-button" onClick={start} autoFocus>
            <span className="ina-ring" aria-hidden="true" />
            <span className="ina-ring" aria-hidden="true" />
            <span className="ina-button-inner">
              <Scissors aria-hidden="true" />
              <span className="ina-button-label">Inaugurate</span>
            </span>
          </button>

          {phase === "count" && (
            <div key={count} className="ina-count" aria-live="assertive">
              {count}
            </div>
          )}
        </div>
      </div>

      <div className="ina-flash" aria-hidden="true" />
      <canvas ref={canvas} className="ina-canvas" aria-hidden="true" />

      <div className="ina-live" role="status">
        <span className="ina-live-dot" aria-hidden="true" />
        SilenDot is live
      </div>
    </div>
  );
}
