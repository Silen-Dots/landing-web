import { CircleCheck, Store } from "lucide-react";
import { usePlayWhenVisible } from "@/shared/motion";
import { DemoPhone, Tap } from "./DemoPhone";
import { onScreen } from "./screenCoords";

const SCREENS = [
  { src: "app-home", className: "sc-home" },
  { src: "app-barcode-name", className: "sc-b1" },
  { src: "app-barcode-phone", className: "sc-b2" },
];

function PosRow({ label, value, row, ok, valueClass }: { label: string; value: string; row: string; ok: string; valueClass: string }) {
  return (
    <div className={`relative rounded-xl bg-paper px-3 py-2 ${row}`}>
      <p className="text-[0.7rem] font-semibold text-muted">{label}</p>
      <p className={`text-base leading-6 font-bold whitespace-nowrap ${valueClass}`}>{value}</p>
      <CircleCheck aria-hidden="true" className={`scan-pos-ok absolute top-1/2 right-2.5 size-5 -translate-y-1/2 text-brand-500 ${ok}`} />
    </div>
  );
}

export function ScannerDemo() {
  const ref = usePlayWhenVisible<HTMLDivElement>();
  return (
    <div ref={ref} data-demo className="scan-demo relative mx-auto w-full max-w-104 pb-6">
      <DemoPhone
        screens={SCREENS}
        label="SilenDot opens Billing Counter, shows a barcode for Full name, then one for Primary contact, and the shop's scanner fills them in"
        className="ml-0"
      >
        <span className="demo-ring sc-hl border-[3px] border-mint opacity-0 shadow-[0_0_0_999px_rgb(11_37_69/0.45)]" style={onScreen(60, 1494, 1098, 744)} />
        <Tap x={610} y={1773} className="sc-tap1" />
        <Tap x={1083} y={2042} className="sc-tap2" />
        <span className="demo-ring sc-beep" style={onScreen(68, 1132, 1083, 443)} />
        <span className="demo-laser" />
      </DemoPhone>
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 w-54 rounded-2xl bg-white p-4 shadow-[0_30px_60px_-28px_rgba(11,37,69,0.55)] ring-1 ring-line"
      >
        <p className="flex items-center gap-2 text-xs font-bold text-muted">
          <Store className="size-4 text-brand-500" />
          Counter 2 · New bill
        </p>
        <div className="mt-3 flex flex-col gap-2">
          <PosRow label="Name" value="Asha Rao" row="sc-row1" ok="sc-ok1" valueClass="sc-name" />
          <PosRow label="Phone" value="98450 12345" row="sc-row2" ok="sc-ok2" valueClass="sc-phone" />
        </div>
        <p className="sc-foot mt-3 text-center text-xs font-semibold text-brand-500">Scanned. Nothing said out loud.</p>
      </div>
    </div>
  );
}
