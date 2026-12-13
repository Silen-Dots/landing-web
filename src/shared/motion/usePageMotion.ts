import Lenis from "lenis";
import { useEffect } from "react";
import { prefersMotion } from "./prefersMotion";

const HEADER_OFFSET = -88;

declare global {
  interface Window {
    __silendotMotion?: boolean;
  }
}

export function usePageMotion() {
  useEffect(() => {
    if (!prefersMotion()) return;
    const root = document.documentElement;
    window.__silendotMotion = true;
    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.setAttribute("data-shown", "");
      else observer.observe(el);
    });

    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: HEADER_OFFSET }, autoRaf: true });
    root.classList.add("smooth-scroll");

    return () => {
      observer.disconnect();
      lenis.destroy();
      root.classList.remove("smooth-scroll");
    };
  }, []);
}
