import { useEffect, useRef } from "react";
import { hasFinePointer, prefersMotion } from "./prefersMotion";

export function useTilt<T extends HTMLElement>(maxDeg = 7) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !prefersMotion() || !hasFinePointer()) return;
    let frame = 0;
    let rx = 0;
    let ry = 0;
    const paint = () => {
      frame = 0;
      el.style.setProperty("--rx", `${rx}deg`);
      el.style.setProperty("--ry", `${ry}deg`);
    };
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const px = (e.clientX - box.left) / box.width - 0.5;
      const py = (e.clientY - box.top) / box.height - 0.5;
      rx = -py * maxDeg * 2;
      ry = px * maxDeg * 2;
      el.dataset.tilting = "on";
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = () => {
      rx = 0;
      ry = 0;
      delete el.dataset.tilting;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, [maxDeg]);
  return ref;
}
