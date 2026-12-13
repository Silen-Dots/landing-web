import { StoreLinks } from "@/shared/components/StoreLinks";
import { reveal } from "@/shared/motion";
import { HeroBarcodeCard } from "./HeroBarcodeCard";
import { HeroQrCard } from "./HeroQrCard";

const HEADLINE = "share by code, not out loud.";
const WORDS = HEADLINE.split(" ");
const ACCENT_FROM = 3;

export function Hero() {
  return (
    <section id="top" className="border-b border-line bg-paper lg:flex lg:min-h-[calc(100svh-4.375rem)] lg:items-center">
      <div className="mx-auto w-full max-w-6xl px-5 pt-14 pb-16 sm:px-8 lg:py-8 short:py-5 tiny:py-4">
        <h1 className="text-[clamp(2.25rem,12.5vw,3.25rem)] leading-[1.05] font-bold tracking-[-0.04em] sm:text-[clamp(1.25rem,calc((100vw_-_4rem)/12.6),4.25rem)] sm:leading-[1.02] sm:whitespace-nowrap short:text-[3.25rem] tiny:text-[2.75rem]">
          {WORDS.map((word, i) => (
            <span key={i}>
              <span {...reveal(i, "word")} className={i >= ACCENT_FROM ? "text-brand-500" : undefined}>
                {word}
              </span>
              {i < WORDS.length - 1 && " "}
              {i === ACCENT_FROM - 1 && <br className="sm:hidden" />}
            </span>
          ))}
        </h1>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 lg:mt-6 lg:grid-cols-2 short:mt-4">
          <div {...reveal(WORDS.length, "up")} className="h-full min-w-0">
            <HeroBarcodeCard />
          </div>
          <div {...reveal(WORDS.length + 1, "up")} className="h-full min-w-0">
            <HeroQrCard />
          </div>
        </div>

        <div {...reveal(WORDS.length + 2, "up")} className="mt-10 flex justify-center lg:mt-6 short:mt-4">
          <StoreLinks large className="justify-center" />
        </div>
      </div>
    </section>
  );
}
