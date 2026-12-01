import { BrandIcon } from "@/shared/components/BrandMark";
import { StoreLinks } from "@/shared/components/StoreLinks";
import { IS_RELEASED } from "@/shared/config/stores";
import { reveal } from "@/shared/motion";

export function GetTheApp() {
  return (
    <section id="get" className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:py-24">
        <div>
          <h2 {...reveal(0, "title")} className="max-w-[20ch] text-3xl font-bold tracking-tight sm:text-4xl">
            {IS_RELEASED ? "Get SilenDot on your phone." : "Coming soon to Android and iPhone."}
          </h2>
          <p {...reveal(1)} className="mt-4 max-w-[34rem] text-lg leading-relaxed text-muted">
            SilenDot works without an account and needs no internet at the counter.
          </p>
          {IS_RELEASED && <StoreLinks className="mt-8" />}
        </div>
        <div {...reveal(1, "zoom")} className="hidden lg:block">
          <div className="float">
            <BrandIcon size={120} className="shadow-[0_24px_60px_-28px_rgba(11,37,69,0.55)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
