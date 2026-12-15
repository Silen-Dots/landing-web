import type { CSSProperties, ReactNode } from "react";
import { onScreen } from "./screenCoords";
import { screenImage } from "./screenImage";

export type HeroShot = { base: string; next?: string; at?: number };

export function HeroTap({ x, y, at }: { x: number; y: number; at: number }) {
  return (
    <span
      aria-hidden="true"
      className="hero-tap demo-tap"
      style={{ ...onScreen(x, y), "--at": `${at}ms` } as CSSProperties}
    />
  );
}

export function HeroPhone({
  screens,
  shot,
  play,
  focused,
  children,
}: {
  screens: string[];
  shot: HeroShot;
  play: string;
  focused: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={`w-24 shrink-0 rounded-[1.35rem] max-[359px]:w-21 min-[400px]:w-28 bg-[#1b1d21] p-1 shadow-xl ring-1 shadow-ink/20 ring-[#4a4f57] transition duration-700 sm:w-32 ${
        focused ? "scale-105 outline-4 outline-brand-500/30" : ""
      }`}
    >
      <div className="relative aspect-540/1200 overflow-hidden rounded-[1.1rem] bg-ink">
        {screens.map((src) => {
          const isNext = shot.next === src;
          return (
            <img
              key={isNext ? `${src}-${play}` : src}
              {...screenImage(src, "(min-width: 40rem) 120px, 104px")}
              alt=""
              width={540}
              height={1200}
              draggable={false}
              className={`absolute inset-0 block size-full ${
                isNext ? "hero-next" : `transition-opacity duration-500 ${shot.base === src ? "opacity-100" : "opacity-0"}`
              }`}
              style={isNext ? ({ "--at": `${shot.at ?? 0}ms` } as CSSProperties) : undefined}
            />
          );
        })}
        <span
          aria-hidden="true"
          className="absolute top-[1.6%] left-1/2 z-10 size-1.5 -translate-x-1/2 rounded-full bg-[#0a0b0d] ring-1 ring-[#2a2d33]"
        />
        <div key={play} className="absolute inset-0">
          {children}
        </div>
      </div>
    </div>
  );
}
