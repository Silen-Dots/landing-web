import { reveal } from "@/shared/motion";
import { BarcodeList } from "./Barcode";
import { SharePass } from "./SharePass";

const BARCODES = [
  { label: "Full name", value: "Asha Rao" },
  { label: "Primary phone", value: "9876543210" },
];

export function ScannerSection() {
  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
        <div {...reveal(0, "left")} className="order-2 mx-auto w-full max-w-sm lg:order-1">
          <SharePass title="Asha" sharing="Full name, Primary phone">
            <BarcodeList items={BARCODES} scanning />
          </SharePass>
        </div>

        <div className="order-1 lg:order-2">
          <h2 {...reveal(0, "title")} className="max-w-[18ch] text-3xl font-bold tracking-tight sm:text-4xl">
            Works with the scanner already on the counter.
          </h2>
          <p {...reveal(1)} className="mt-5 max-w-[32rem] text-lg leading-relaxed text-muted">
            Most billing scanners read barcodes, one field at a time. SilenDot gives each detail its own barcode,
            so the cashier scans your name into the name field and your number into the number field. Nothing to
            install at the shop.
          </p>
          <p {...reveal(2)} className="mt-4 max-w-[32rem] text-lg leading-relaxed text-muted">
            No internet needed at the counter. Your screen names each barcode, like “Primary phone”, and never
            shows the number itself.
          </p>
        </div>
      </div>
    </section>
  );
}
