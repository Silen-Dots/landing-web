import { Link } from "react-router-dom";
import { BUSINESS_PORTAL_URL, SUPPORT_EMAIL } from "@/shared/config/links";
import { reveal } from "@/shared/motion";
import { BarcodeList } from "./Barcode";
import { SharePass } from "./SharePass";

const BARCODES = [
  { label: "Business name", value: "Acme Traders" },
  { label: "GSTIN", value: "29ABCDE1234F1Z5" },
];

const PORTAL = [
  "One printed code per outlet, with your shop’s name and place",
  "Mark each detail as required or optional, and change the list any time",
  "See how many customers scanned and billed each day",
  "A Verified badge once we’ve checked your business",
];

const FEATURES = [
  "Business name, owner and GSTIN, each as its own barcode",
  "Billing address, phones and email, ready to scan",
  "PAN fills in from your GSTIN and never goes into a code",
  "As many businesses as you run, next to your personal details",
];

export function BusinessSection() {
  return (
    <section id="business" className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
      <div>
        <h2 {...reveal(0, "title")} className="max-w-[18ch] text-3xl font-bold tracking-tight sm:text-4xl">
          Run a shop? Your GST details fit in a barcode too.
        </h2>
        <p {...reveal(1)} className="mt-5 max-w-[32rem] text-lg leading-relaxed text-muted">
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
        <div {...reveal(0, "zoom")} className="mt-10 rounded-2xl bg-ink p-6 text-white">
          <p className="text-sm font-bold text-mint">SilenDot for Business</p>
          <p className="mt-1 text-lg font-bold">Take customers’ details at your counter.</p>
          <ul className="mt-3 flex flex-col gap-1.5 text-on-ink-muted">
            {PORTAL.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-mint" />
                {item}
              </li>
            ))}
          </ul>
          <a
            href={BUSINESS_PORTAL_URL || `mailto:${SUPPORT_EMAIL}?subject=SilenDot%20for%20Business`}
            className="lift mt-5 inline-block rounded-full bg-mint px-5 py-2.5 text-sm font-bold text-ink hover:bg-white"
          >
            {BUSINESS_PORTAL_URL ? "Register your business" : "Email us to register"}
          </a>
        </div>
        <div {...reveal(1, "zoom")} className="mt-5 rounded-2xl border border-line bg-surface p-6">
          <p className="text-lg font-bold">Just want a quick code?</p>
          <p className="mt-1 text-muted">
            Make a free counter QR code without an account. Customers scan it in the queue and arrive with
            barcodes ready.
          </p>
          <Link
            to="/counter-qr"
            className="lift mt-4 inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white hover:bg-ink-soft"
          >
            Make a counter QR code
          </Link>
        </div>
      </div>

      <div {...reveal(1, "right")} className="mx-auto w-full max-w-sm">
        <SharePass title="Acme Traders" sharing="Business name, GSTIN">
          <BarcodeList items={BARCODES} scanning />
          <p className="mt-4 text-center text-sm text-muted">Ask them to scan each barcode, one at a time</p>
        </SharePass>
      </div>
    </section>
  );
}
