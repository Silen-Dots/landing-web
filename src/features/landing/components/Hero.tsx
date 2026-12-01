import { StoreLinks } from "@/shared/components/StoreLinks";
import { reveal, usePointerGlow, useTilt } from "@/shared/motion";
import { CounterDemo } from "./CounterDemo";
import { HeroMark } from "./HeroMark";

const HEADLINE = "Your number is nobody else’s business.";

export function Hero() {
  const glow = usePointerGlow<HTMLElement>();
  const tilt = useTilt<HTMLDivElement>(5);
  return (
    <section id="top" ref={glow} className="pointer-glow relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="aurora aurora-a -top-40 -left-32 size-[34rem] bg-brand-500/30" />
        <div className="aurora aurora-b -right-40 -bottom-48 size-[38rem] bg-mint/20" />
      </div>
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-14 pb-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20 lg:pb-28">
        <div>
          <HeroMark className="mb-10 h-24 sm:h-28" />
          <h1 className="max-w-[12ch] text-[clamp(2.75rem,6.6vw,5.5rem)] leading-[0.98] font-bold tracking-[-0.04em]">
            {HEADLINE.split(" ").map((word, i) => (
              <span key={i}>
                <span {...reveal(i, "word")}>{word}</span>{" "}
              </span>
            ))}
          </h1>
          <p {...reveal(7)} className="mt-7 max-w-[34rem] text-lg leading-relaxed text-on-ink-muted sm:text-xl">
            At the billing counter, show a code instead of saying your phone number, name or address out loud.
            SilenDot keeps your details on your phone and shares only what you pick.
          </p>
          <div {...reveal(9)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#how"
              className="lift rounded-2xl bg-mint px-6 py-4 text-base font-bold text-ink hover:bg-white"
            >
              See how it works
            </a>
            <StoreLinks onDark />
          </div>
        </div>

        <div {...reveal(5, "zoom")} className="mx-auto w-full max-w-sm">
          <div className="float">
            <div
              ref={tilt}
              className="tilt rounded-[44px] bg-paper p-4 text-ink shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)] ring-8 ring-white/10 sm:p-5"
            >
              <CounterDemo />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
