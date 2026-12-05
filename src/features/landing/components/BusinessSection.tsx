import type { CSSProperties } from "react";
import { WifiOff } from "lucide-react";
import { Link } from "react-router-dom";
import { labelOf, requestPayload } from "@/features/counter-qr";
import { DotQr } from "@/shared/components/DotQr";
import { reveal } from "@/shared/motion";
import { BarcodeList } from "./Barcode";
import { SharePass } from "./SharePass";

const BARCODES = [
  { label: "Business name", value: "Acme Traders" },
  { label: "GSTIN", value: "29ABCDE1234F1Z5" },
];

const COUNTER_STEPS = [
  "Type your shop name, tick the personal or business details you need, and mark which are optional",
  "Print it, or show it on a screen at the counter",
  "Customers scan it while they queue, and SilenDot gets their barcodes ready",
  "Free, no account, works fully offline. Nothing is sent to us",
];

const ASKS = ["p:nm", "p:ph", "p:em"];
const OPTIONAL = new Set(["p:em"]);
const SAMPLE_SHOP = "Sharma Electronics";

const FEATURES = [
  "Business name, owner and GSTIN, each as its own barcode",
  "Billing address, phones and email, ready to scan",
  "PAN fills in from your GSTIN",
  "As many businesses as you run, next to your personal details",
];

function Standee() {
  return (
    <div className="relative mx-auto w-full max-w-68">
      <div className="float">
        <div className="rounded-4xl bg-white p-6 text-center text-ink shadow-[0_40px_80px_-36px_rgba(0,0,0,0.7)]">
          <p className="font-display text-xl font-bold tracking-tight">{SAMPLE_SHOP}</p>
          <p className="mt-1 text-xs font-semibold text-muted">Scan with SilenDot before you reach the counter</p>
          <div className="relative mx-auto mt-5 w-fit rounded-2xl bg-paper p-4 ring-1 ring-line">
            <DotQr
              value={requestPayload(SAMPLE_SHOP, new Set(ASKS), OPTIONAL)}
              label={`A sample counter QR code for ${SAMPLE_SHOP}, asking for full name and phone number, and email if you want to share it`}
              sturdy
              className="w-40"
            />
            <span aria-hidden="true" className="biz-scanline" />
          </div>
          <p className="mt-5 text-xs font-bold tracking-wide text-muted uppercase">We need</p>
          <ul className="mt-2 flex flex-wrap justify-center gap-2">
            {ASKS.map((code, i) => (
              <li
                key={code}
                className={`icon-pop rounded-full px-3 py-1 text-sm font-bold ${
                  OPTIONAL.has(code) ? "text-muted ring-1 ring-line" : "bg-brand-50 text-brand-500"
                }`}
                style={{ "--i": i + 2 } as CSSProperties}
              >
                {labelOf(code)}
                {OPTIONAL.has(code) && <span className="font-medium"> · optional</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-6 flex justify-center sm:absolute sm:-top-5 sm:-right-8 sm:mt-0">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]">
          <WifiOff aria-hidden="true" className="size-4 text-brand-500" />
          Works offline
        </span>
      </p>
    </div>
  );
}

export function BusinessSection() {
  return (
    <section id="business" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <h2 {...reveal(0, "title")} className="max-w-[18ch] text-3xl font-bold tracking-tight sm:text-4xl">
            Run a shop? Your GST details fit in a barcode too.
          </h2>
          <p {...reveal(1)} className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            Add your businesses alongside your own details. When a supplier needs them for an invoice, show the
            barcodes instead of reading out fifteen characters of GSTIN.
          </p>
          <ul className="mt-8 flex flex-col gap-3.5">
            {FEATURES.map((feature, i) => (
              <li key={feature} {...reveal(i + 2, "left")} className="flex gap-3 text-lg">
                <span aria-hidden="true" className="pulse-dot mt-2.5 size-2 shrink-0 rounded-full bg-brand-500" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div {...reveal(1, "right")} className="mx-auto w-full max-w-sm">
          <SharePass title="Acme Traders" sharing="Business name, GSTIN">
            <BarcodeList items={BARCODES} scanning />
            <p className="mt-4 text-center text-sm text-muted">Ask them to scan each barcode, one at a time</p>
          </SharePass>
        </div>
      </div>

      <div
        {...reveal(0, "zoom")}
        className="relative isolate mt-20 grid items-center gap-14 overflow-hidden rounded-4xl bg-ink px-6 py-12 text-white sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:px-14 lg:py-16"
      >
        <div aria-hidden="true" className="aurora aurora-a -top-40 -right-20 -z-10 size-112 bg-brand-500/25" />
        <div>
          <p className="text-sm font-bold text-mint">Counter QR code for shops</p>
          <p className="mt-2 max-w-[20ch] font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Ask for the details you need, without asking out loud.
          </p>
          <ol className="mt-6 flex flex-col gap-3 text-on-ink-muted">
            {COUNTER_STEPS.map((item, i) => (
              <li key={item} {...reveal(i + 1, "left")} className="flex gap-3 text-lg">
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-mint/15 text-sm font-bold text-mint"
                >
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>
          <Link
            to="/counter-qr"
            className="lift mt-8 inline-block rounded-full bg-mint px-6 py-3 font-bold text-ink hover:bg-white"
          >
            Make your counter QR code
          </Link>
        </div>
        <div {...reveal(2, "zoom")} className="py-6">
          <Standee />
        </div>
      </div>

    </section>
  );
}
