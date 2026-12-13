import { usePlayWhenVisible } from "@/shared/motion";
import { DemoPhone, Tap } from "./DemoPhone";

export function HubPhone() {
  const ref = usePlayWhenVisible<HTMLDivElement>();
  return (
    <div ref={ref} data-demo className="hub-demo">
      <DemoPhone
        label="Identity Hub: the QR code stays blurred until Show QR code is tapped, then a live code appears that expires in 45 seconds"
        screens={[
          { src: "app-qr-hidden", className: "hub-hidden" },
          { src: "app-qr-live", className: "hub-live" },
        ]}
      >
        <Tap x={610} y={2587} className="hub-tap" />
      </DemoPhone>
    </div>
  );
}

export function BarcodePhone() {
  const ref = usePlayWhenVisible<HTMLDivElement>();
  return (
    <div ref={ref} data-demo className="bc-demo">
      <DemoPhone
        label="Billing Counter: one barcode per detail, first Primary contact with only its last 4 digits, then Full name"
        screens={[
          { src: "app-barcode-contact", className: "bc-name" },
          { src: "app-barcode-name", className: "bc-phone" },
        ]}
      >
        <Tap x={1096} y={2118} className="bc-next" />
        <Tap x={122} y={2076} className="bc-prev" />
      </DemoPhone>
    </div>
  );
}

export function HomePhone() {
  return (
    <DemoPhone
      label="SilenDot home: Billing Counter with Individual, Business and Custom POS, and Identity Hub with Basic, Social, Work and Custom"
      screens={[{ src: "app-home", className: "" }]}
    />
  );
}
