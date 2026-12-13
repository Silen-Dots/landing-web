import { BrandIcon } from "@/shared/components/BrandMark";
import { StoreLinks } from "@/shared/components/StoreLinks";
import { IS_RELEASED } from "@/shared/config/stores";
import { reveal } from "@/shared/motion";

export function GetTheApp() {
  return (
    <section id="get" className="bg-paper">
      <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 lg:pb-28">
        <div
          {...reveal(0, "zoom")}
          className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-center text-white sm:px-12 lg:py-20"
        >
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="aurora -top-40 left-1/2 size-120 -translate-x-1/2 bg-brand-500/30" />
          </div>
          <div className="float mx-auto w-fit">
            <BrandIcon size={88} className="shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/15" />
          </div>
          <h2 {...reveal(1, "title")} className="mx-auto mt-8 max-w-[20ch] text-3xl font-bold tracking-tight sm:text-4xl">
            {IS_RELEASED ? "Get SilenDot on your phone." : "Coming soon to Android and iPhone."}
          </h2>
          {IS_RELEASED && (
            <div {...reveal(2)}>
              <StoreLinks large onDark className="mt-10 justify-center" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
