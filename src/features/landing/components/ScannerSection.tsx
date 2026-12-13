import { reveal } from "@/shared/motion";
import { ScannerDemo } from "./ScannerDemo";

export function ScannerSection() {
  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
        <div {...reveal(0, "left")} className="order-2 mx-auto w-full max-w-104 lg:order-1">
          <ScannerDemo />
        </div>

        <div className="order-1 lg:order-2">
          <h2 {...reveal(0, "title")} className="max-w-[18ch] text-3xl font-bold tracking-tight sm:text-4xl">
            Works with the scanner already on the counter.
          </h2>
          <p {...reveal(1)} className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            Most billing scanners read barcodes, one field at a time. SilenDot gives each detail its own barcode,
            so the cashier scans your name into the name field and your number into the number field. Nothing to
            install at the shop.
          </p>
          <p {...reveal(2)} className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
            No internet needed at the counter. Your screen names each barcode, like “Full name”, and shows only the
            last 4 digits of a phone number.
          </p>
        </div>
      </div>
    </section>
  );
}
