import { useDemo, type Screen } from "../demoContext";
import { BarcodeScreen } from "../screens/BarcodeScreen";
import { ContactDetailScreen, ContactsScreen } from "../screens/ContactsScreens";
import { BusinessScreen, EditScreen, PersonalScreen } from "../screens/DataScreens";
import { HomeScreen } from "../screens/HomeScreen";
import { PickScreen } from "../screens/PickScreen";
import { QrShareScreen } from "../screens/QrShareScreen";
import { MenuScreen } from "../screens/MenuScreens";
import { ScannedScreen, ScanScreen } from "../screens/ScanScreens";
import { BottomNav } from "./BottomNav";
import { SideMenu } from "./SideMenu";
import { PhoneFrame, StatusBar, Toast } from "./ui";

function Pushed({ screen }: { screen: Screen }) {
  switch (screen.name) {
    case "qr":
      if ("business" in screen) return <QrShareScreen business />;
      return "keys" in screen ? <QrShareScreen keys={screen.keys} /> : <QrShareScreen preset={screen.preset} />;
    case "barcode":
      return <BarcodeScreen keys={screen.keys} source={screen.source} heading={screen.heading} subject={screen.subject} from={screen.from} />;
    case "pick":
      return <PickScreen format={screen.format} />;
    case "scan":
      return <ScanScreen />;
    case "scanned":
      return <ScannedScreen />;
    case "contact":
      return <ContactDetailScreen id={screen.id} />;
    case "edit":
      return <EditScreen />;
    case "menu":
      return <MenuScreen page={screen.page} />;
  }
}

export function DemoApp() {
  const { tab, top, stack } = useDemo();
  const light = top?.name === "qr" || top?.name === "barcode";

  return (
    <PhoneFrame>
      <div className={`absolute inset-x-0 top-0 z-30 ${light ? "bg-surface" : "bg-[#122542]"}`}>
        <StatusBar light={light} />
      </div>
      <div className="absolute inset-0 flex flex-col pt-7" inert={top !== null}>
        <div key={tab} className="try-fade flex min-h-0 flex-1 flex-col">
          {tab === "home" && <HomeScreen />}
          {tab === "personal" && <PersonalScreen />}
          {tab === "business" && <BusinessScreen />}
          {tab === "contacts" && <ContactsScreen />}
        </div>
        <BottomNav />
      </div>
      {top && (
        <div key={`${stack.length}-${top.name}`} className="try-push absolute inset-0 z-25 flex flex-col pt-7">
          <div className="flex min-h-0 flex-1 flex-col">
            <Pushed screen={top} />
          </div>
        </div>
      )}
      <SideMenu />
      <Toast />
    </PhoneFrame>
  );
}
