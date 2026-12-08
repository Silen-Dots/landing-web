import { StoreLinks } from "@/shared/components/StoreLinks";
import { reveal } from "@/shared/motion";
import { HeroBarcodeCard } from "./HeroBarcodeCard";
import { HeroQrCard } from "./HeroQrCard";

const TAGLINE = "Scan smart, move fast";

export function Hero() {
  return (
    <section id="top" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 lg:pt-16 lg:pb-20">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end">
          <h1 className="text-[clamp(2.5rem,5.6vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.04em]">
            {TAGLINE.split(" ").map((word, i) => (
              <span key={i}>
                <span {...reveal(i, "word")} className={i >= 2 ? "text-brand-500" : undefined}>
                  {word}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p {...reveal(3)} className="max-w-lg text-lg leading-relaxed text-muted lg:justify-self-end lg:pb-2">
            Two simple ways to share your details without saying them out loud.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
          <div {...reveal(4, "up")} className="h-full min-w-0">
            <HeroBarcodeCard />
          </div>
          <div {...reveal(5, "up")} className="h-full min-w-0">
            <HeroQrCard />
          </div>
        </div>

        <div {...reveal(6, "up")} className="mt-10 flex justify-center">
          <StoreLinks large className="justify-center" />
        </div>
      </div>
    </section>
  );
}
