import { CounterDemo } from "./CounterDemo";
import { HeroMark } from "./HeroMark";

export function Hero() {
  return (
    <section id="top" className="bg-ink text-white">

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-14 pb-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20 lg:pb-28">
        <div>
          {/* The page's opening beat: the mark builds itself, said then scanned. */}
          <HeroMark className="mb-10 h-24 sm:h-28" />
          <h1 className="max-w-[12ch] text-[clamp(2.75rem,6.6vw,5.5rem)] leading-[0.98] font-bold tracking-[-0.04em]">
            Your number is nobody else’s business.
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-on-ink-muted sm:text-xl">
            At the billing counter, show a code instead of saying your phone number, name or address out loud.
            SilenDot keeps your details on your phone and shares only what you pick.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#how"
              className="rounded-2xl bg-mint px-6 py-4 text-base font-bold text-ink transition-colors hover:bg-white"
            >
              See how it works
            </a>
            <p className="text-sm font-semibold text-on-ink-muted">Coming soon to Android and iPhone</p>
          </div>
        </div>

        {/* A phone-sized panel, so the demo reads as the app on a screen. */}
        <div className="mx-auto w-full max-w-sm rounded-[44px] bg-paper p-4 text-ink shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)] ring-8 ring-white/10 sm:p-5">
          <CounterDemo />
        </div>
      </div>
    </section>
  );
}
