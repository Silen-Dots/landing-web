import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { prefersMotion } from "@/shared/motion/prefersMotion";
import { Wordmark } from "./BrandMark";

function useReadingAids(enabled: boolean) {
  const bar = useRef<HTMLDivElement>(null);
  const toTop = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("scale", `${max > 0 ? Math.min(1, window.scrollY / max) : 0} 1`);
      const button = toTop.current;
      if (button) {
        const shown = window.scrollY > window.innerHeight * 1.5;
        button.toggleAttribute("data-shown", shown);
        button.inert = !shown;
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return { bar, toTop };
}

const backToTop = () => {
  window.scrollTo({ top: 0, behavior: prefersMotion() ? "smooth" : "instant" });
  document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true });
};

export function SimpleHeader({ reading = false }: { reading?: boolean }) {
  const { bar, toTop } = useReadingAids(reading);

  return (
    <>
      <div className="sticky top-0 z-50 bg-paper/85 backdrop-blur-md">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
          <Link to="/" aria-label="SilenDot home">
            <Wordmark height={40} tagline="sm" />
          </Link>
          <a
            href={`${import.meta.env.BASE_URL}#get`}
            className="rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-white hover:bg-ink-soft"
          >
            Get the app
          </a>
        </header>
        {reading && (
          <div
            ref={bar}
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-px h-1 origin-left bg-linear-to-r from-brand-500 to-mint"
            style={{ scale: "0 1" }}
          />
        )}
      </div>
      {reading && (
        <button
          ref={toTop}
          type="button"
          inert
          onClick={backToTop}
          aria-label="Back to top"
          className="pointer-events-none fixed right-4 bottom-4 z-40 grid size-12 translate-y-3 place-items-center rounded-full bg-ink text-white opacity-0 shadow-lg ring-1 ring-white/10 transition duration-200 hover:bg-ink-soft data-shown:pointer-events-auto data-shown:translate-y-0 data-shown:opacity-100 sm:right-6 sm:bottom-6"
        >
          <ArrowUp aria-hidden="true" className="size-5" />
        </button>
      )}
    </>
  );
}
