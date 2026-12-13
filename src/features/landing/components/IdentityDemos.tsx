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
        label="Billing Counter: one barcode per detail, labelled Full name, then Primary contact with only its last 4 digits"
        screens={[
          { src: "app-barcode-name", className: "bc-name" },
          { src: "app-barcode-phone", className: "bc-phone" },
        ]}
      >
        <Tap x={1083} y={2042} className="bc-next" />
        <Tap x={135} y={2042} className="bc-prev" />
      </DemoPhone>
    </div>
  );
}

export function HomePhone() {
  return (
    <DemoPhone
      label="SilenDot home: Identity Hub with Basic, Social, Work and Custom, and Billing Counter with Individual, Business and Custom POS"
      screens={[{ src: "app-home", className: "" }]}
    />
  );
}
