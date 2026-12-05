import type { ReactNode } from "react";
import { useTilt } from "@/shared/motion";
import { onScreen } from "./screenCoords";

export function Tap({ x, y, className }: { x: number; y: number; className: string }) {
  return <span aria-hidden="true" className={`demo-tap ${className}`} style={onScreen(x, y)} />;
}

export function DemoPhone({
  screens,
  label,
  className = "",
  children,
}: {
  screens: { src: string; className: string }[];
  label: string;
  className?: string;
  children?: ReactNode;
}) {
  const tilt = useTilt<HTMLDivElement>(7);
  return (
    <div role="img" aria-label={label} className={`mx-auto w-full max-w-60 ${className}`}>
      <div ref={tilt} className="tilt relative rounded-[2.2rem] bg-[#1b1d21] p-2 shadow-[0_30px_60px_-30px_rgba(11,37,69,0.6)] ring-1 ring-[#4a4f57]">
        <span aria-hidden="true" className="absolute top-24 -right-0.75 h-12 w-0.75 rounded-r bg-[#3a3f47]" />
        <div className="relative aspect-540/1200 overflow-hidden rounded-[1.7rem] bg-ink">
          {screens.map((screen) => (
            <img
              key={screen.src}
              src={`${import.meta.env.BASE_URL}screens/${screen.src}.webp`}
              alt=""
              width={540}
              height={1200}
              loading="lazy"
              className={`absolute inset-0 block size-full ${screen.className}`}
            />
          ))}
          <span aria-hidden="true" className="absolute top-[1.1%] left-[7%] text-[0.6rem] font-semibold text-white">
            9:41
          </span>
          <span
            aria-hidden="true"
            className="absolute top-[1.6%] left-1/2 z-10 size-2.5 -translate-x-1/2 rounded-full bg-[#0a0b0d] ring-1 ring-[#2a2d33]"
          />
          {children}
        </div>
      </div>
    </div>
  );
}
