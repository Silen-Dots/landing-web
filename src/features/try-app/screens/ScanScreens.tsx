import { BookmarkPlus, CircleCheck, Images, QrCode, ScanLine, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SCANNED_FRIEND } from "../data";
import { useDemo } from "../demoContext";
import { AppBar, AppButton, IconButton, Scroll, Spinner } from "../components/ui";
import { IdCard, InfoGroup, Initials, SocialChips } from "../components/ContactView";

type Stage = "camera" | "asking" | "receiving";

const CORNER = "absolute size-7 border-mint";

export function ScanScreen() {
  const { replace, pop, say } = useDemo();
  const [stage, setStage] = useState<Stage>("camera");

  useEffect(() => {
    if (stage === "asking") {
      const t = window.setTimeout(() => setStage("receiving"), 2600);
      return () => window.clearTimeout(t);
    }
    if (stage === "receiving") {
      const t = window.setTimeout(() => replace({ name: "scanned" }), 1100);
      return () => window.clearTimeout(t);
    }
  }, [stage, replace]);

  return (
    <div className="flex h-full flex-col bg-paper">
      <AppBar
        back={stage !== "camera"}
        title={stage === "camera" ? "Scan QR code" : "Live QR code"}
        actions={
          stage === "camera" ? (
            <IconButton label="Scan from photo" onClick={() => say("In the app, this picks a QR code from your photos.")} className="mr-1">
              <Images className="size-5.5" />
            </IconButton>
          ) : undefined
        }
      />
      {stage === "camera" ? (
        <div className="relative flex flex-1 flex-col overflow-hidden bg-black">
          <div className="flex flex-1 flex-col items-center justify-center px-6">
            <button
              type="button"
              aria-label="Scan Ravi’s sample QR code"
              onClick={() => setStage("asking")}
              className="group relative aspect-square w-[62%] rounded-[18px] border border-white/45 transition active:scale-[0.98]"
            >
              <span className={`${CORNER} top-2 left-2 rounded-tl-[10px] border-t-[3.5px] border-l-[3.5px]`} />
              <span className={`${CORNER} top-2 right-2 rounded-tr-[10px] border-t-[3.5px] border-r-[3.5px]`} />
              <span className={`${CORNER} bottom-2 left-2 rounded-bl-[10px] border-b-[3.5px] border-l-[3.5px]`} />
              <span className={`${CORNER} right-2 bottom-2 rounded-br-[10px] border-r-[3.5px] border-b-[3.5px]`} />
              <span aria-hidden="true" className="try-scanline absolute inset-x-5 h-0.5 rounded-full bg-mint/80 shadow-[0_0_12px_2px_rgba(52,211,153,0.6)]" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="flex flex-col items-center gap-2 rounded-2xl bg-white/8 px-4 py-3 text-white/85 transition group-hover:bg-white/14">
                  <QrCode className="size-8" />
                  <span className="text-[12px] font-semibold">Tap to scan a sample</span>
                </span>
              </span>
            </button>
            <p className="mt-6 text-center text-[14px] font-medium text-white">Point your camera at someone’s SilenDot QR code.</p>
          </div>
          <div className="flex justify-center pb-6">
            <IconButton label="Close scanner" onClick={pop} className="size-13 border border-white/30 text-white">
              <X className="size-6" />
            </IconButton>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center bg-paper p-6 text-center">
          {stage === "asking" ? (
            <div className="try-pop flex flex-col items-center">
              <p className="text-lg font-bold tracking-[-0.2px] text-ink">Waiting for them to tap your number</p>
              <p className="mt-1.5 text-[13px] font-medium text-muted">Show them this number. They tap it on their phone to share.</p>
              <p className="mt-5 text-[40px] leading-none font-medium tracking-[14px] text-[#047857]">47</p>
              <span className="mt-6">
                <Spinner size={22} />
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <Spinner size={28} />
              <p className="mt-4 text-base font-medium text-muted">Receiving…</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function ScannedScreen() {
  const { saveContact, say, replace, contacts, emit } = useDemo();
  const friend = SCANNED_FRIEND;
  const saved = contacts.some((c) => c.id === friend.id);

  const save = () => {
    if (saveContact(friend)) {
      say("Profile saved to SilenDot.");
      emit("contact-saved");
    }
  };

  return (
    <div className="flex h-full flex-col bg-paper">
      <AppBar title="Scanned details" />
      <Scroll className="px-5 pt-5">
        <div className="flex items-center gap-4">
          <Initials name={friend.name} size={50} />
          <h3 className="text-[21px] font-bold tracking-[-0.3px] text-ink">{friend.name}</h3>
        </div>
        <InfoGroup
          title="Personal"
          rows={[
            { label: "Primary contact", value: friend.phone, actions: ["call", "whatsapp"] },
            { label: "Email", value: friend.email, actions: ["mail"] },
          ]}
        />
        {friend.socials && friend.socials.length > 0 && <SocialChips socials={friend.socials} />}
        <h4 className="pt-5 pb-2 pl-1 font-sans text-[13px] font-semibold text-muted">Work</h4>
        <IdCard kicker={friend.company} title={friend.name} subtitle={friend.title} rows={[{ icon: "mail", value: friend.workEmail }]} />
        <div className="h-4" />
      </Scroll>
      <div className="flex flex-col gap-1 px-5 pt-3 pb-3">
        <AppButton disabled={saved} onClick={save} icon={saved ? <CircleCheck className="size-4.5" /> : <BookmarkPlus className="size-4.5" />}>
          {saved ? "Saved to SilenDot" : "Save to SilenDot"}
        </AppButton>
        <AppButton variant="text" icon={<ScanLine className="size-4.5" />} onClick={() => replace({ name: "scan" })}>
          Scan another code
        </AppButton>
      </div>
    </div>
  );
}
