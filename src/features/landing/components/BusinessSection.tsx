import { reveal } from "@/shared/motion";
import { BarcodeList } from "./Barcode";
import { SharePass } from "./SharePass";

const BARCODES = [
  { label: "Business name", value: "Acme Traders" },
  { label: "GSTIN", value: "29ABCDE1234F1Z5" },
];

const FEATURES = [
  "Business name, owner and GSTIN, each as its own barcode",
  "Billing address, phones and email, ready to scan",
  "PAN fills in from your GSTIN",
  "A QR code with your business name, phones, address, website and links",
  "As many businesses as you run, next to your personal details",
];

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
            <p className="mt-4 text-center text-sm text-muted">Ask the cashier to scan each barcode. Show them only to the person billing you.</p>
          </SharePass>
        </div>
      </div>
    </section>
  );
}
