import { StoreLinks } from "@/shared/components/StoreLinks";
import { reveal } from "@/shared/motion";
import { HeroBarcodeCard } from "./HeroBarcodeCard";
import { HeroQrCard } from "./HeroQrCard";

const TAGLINE = "Scan smarter, move faster";

export function Hero() {
  return (
    <section id="top" className="border-b border-line bg-paper lg:flex lg:min-h-[calc(100svh-4.375rem)] lg:items-center">
      <div className="mx-auto w-full max-w-6xl px-5 pt-14 pb-16 sm:px-8 lg:py-8 short:py-5 tiny:py-4">
        <h1 className="text-[clamp(1.25rem,calc((100vw_-_4rem)/12.2),4.25rem)] leading-[1.02] font-bold tracking-[-0.04em] whitespace-nowrap short:text-[3.25rem] tiny:text-[2.75rem]">
          {TAGLINE.split(" ").map((word, i) => (
            <span key={i}>
              <span {...reveal(i, "word")} className={i >= 2 ? "text-brand-500" : undefined}>
                {word}
              </span>
              {i < 3 && " "}
            </span>
          ))}
        </h1>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 lg:mt-6 lg:grid-cols-2 short:mt-4">
          <div {...reveal(4, "up")} className="h-full min-w-0">
            <HeroBarcodeCard />
          </div>
          <div {...reveal(5, "up")} className="h-full min-w-0">
            <HeroQrCard />
          </div>
        </div>

        <div {...reveal(6, "up")} className="mt-10 flex justify-center lg:mt-6 short:mt-4">
          <StoreLinks large className="justify-center" />
        </div>
      </div>
    </section>
  );
}
