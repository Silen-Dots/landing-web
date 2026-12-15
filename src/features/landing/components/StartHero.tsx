import { LockKeyhole } from "lucide-react";
import type { CSSProperties } from "react";
import { Wordmark } from "@/shared/components/BrandMark";
import { DotQr } from "@/shared/components/DotQr";
import { StoreLinks } from "@/shared/components/StoreLinks";
import { SITE_URL } from "@/shared/config/links";
import { ALL_STORES_OPEN } from "@/shared/config/stores";
import { Barcode } from "./Barcode";
import { screenImage } from "./screenImage";

const enterAt = (index: number) => ({ "--i": index }) as CSSProperties;

function PhoneShot() {
  return (
    <div className="relative w-56 rounded-[2.4rem] bg-[#1b1d21] p-2 shadow-[0_40px_80px_-30px_rgba(11,37,69,0.55)] ring-1 ring-[#4a4f57] sm:w-64 lg:w-[17.5rem]">
      <span aria-hidden="true" className="absolute top-24 -right-0.75 h-12 w-0.75 rounded-r bg-[#3a3f47]" />
      <span aria-hidden="true" className="absolute top-20 -left-0.75 h-8 w-0.75 rounded-l bg-[#3a3f47]" />
      <img
        {...screenImage("app-home", "(min-width: 64rem) 264px, (min-width: 40rem) 240px, 208px")}
        fetchPriority="high"
        alt="The SilenDot home screen with Billing Counter and Identity Hub"
        width={540}
        height={1200}
        className="block aspect-540/1200 w-full rounded-[1.95rem]"
      />
    </div>
  );
}

function BarcodeCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-[#122542] p-2 shadow-[0_12px_26px_-14px_rgba(11,37,69,0.55)]">
      <div className="rounded-lg border-[2.5px] border-[#f2b53a] bg-white px-2 py-1.5">
        <Barcode text={value} className="h-7 text-ink" />
      </div>
      <p className="mt-1.5 truncate text-center text-[0.55rem] font-semibold text-white">{label}</p>
    </div>
  );
}

function QrCard({ caption, value }: { caption: string; value: string }) {
  return (
    <div className="mx-auto w-28 rounded-2xl bg-surface p-2 shadow-[0_12px_26px_-14px_rgba(11,37,69,0.4)] ring-1 ring-line">
      <div className="rounded-lg border-2 border-brand-500 p-1">
        <DotQr value={value} label="" className="block aspect-square w-full" />
      </div>
      <p className="mt-1 flex items-center justify-center gap-1 text-[0.55rem] font-semibold text-muted">
        <LockKeyhole aria-hidden="true" className="size-2.5 text-brand-500" />
        {caption}
      </p>
    </div>
  );
}

const RAIL = [
  { kind: "barcode", label: "Primary contact : XXXXXX0101", value: "9000010101" },
  { kind: "qr", caption: "Expires in 0:45", value: "SilenDot sample code one. Holds no details." },
  { kind: "barcode", label: "Full name", value: "Asha Rao" },
  { kind: "qr", caption: "Basic", value: "SilenDot sample code two. Holds no details." },
  { kind: "barcode", label: "Email", value: "asha.rao@example.com" },
  { kind: "qr", caption: "Work", value: "SilenDot sample code three. Holds no details." },
] as const;

function CodeRail() {
  const items = [...RAIL, ...RAIL];
  return (
    <div aria-hidden="true" className="code-rail relative w-40 shrink-0 overflow-hidden max-sm:hidden">
      <div className="rail-track absolute inset-x-0 top-0 flex flex-col gap-4 px-1">
        {items.map((item, i) =>
          item.kind === "barcode" ? (
            <BarcodeCard key={i} label={item.label} value={item.value} />
          ) : (
            <QrCard key={i} caption={item.caption} value={item.value} />
          ),
        )}
      </div>
    </div>
  );
}

export function StartHero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-line bg-white lg:flex lg:min-h-[calc(100svh-4.375rem)] lg:items-center"
    >
      <div aria-hidden="true" className="start-dots absolute inset-0 -z-10" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pt-12 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-8 lg:py-12">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 style={enterAt(1)} className="page-enter [&_img]:h-auto [&_img]:w-[min(30rem,84vw)]">
            <Wordmark height={140} tagline />
          </h1>

          <p style={enterAt(2)} className="page-enter mt-6 max-w-lg text-lg leading-relaxed text-muted sm:text-xl">
            Show a barcode at the billing counter. Share your contact with a QR code. Your number never has to be said
            out loud again.
          </p>

          <div id="get" className="mt-8 flex scroll-mt-[100vh] items-center gap-6">
            <StoreLinks large className="justify-center lg:shrink-0 lg:flex-nowrap lg:justify-start" />
            {ALL_STORES_OPEN && (
              <div className="hidden items-center gap-3 border-l border-line pl-6 xl:flex">
                <div className="rounded-xl bg-white p-1.5 ring-1 ring-line">
                  <DotQr value={SITE_URL} label="QR code to open SilenDot on your phone" sturdy className="block size-[4.5rem]" />
                </div>
                <p className="w-24 text-xs leading-snug font-semibold text-muted">Scan to get it on your phone</p>
              </div>
            )}
          </div>
        </div>

        <div style={enterAt(2)} className="page-enter relative mx-auto flex justify-center gap-6 py-6 sm:gap-8 lg:py-0">
          <PhoneShot />
          <CodeRail />
        </div>
      </div>
    </section>
  );
}
