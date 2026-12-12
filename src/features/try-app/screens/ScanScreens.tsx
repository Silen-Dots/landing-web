import { BadgeCheck, BookmarkPlus, CircleCheck, ImageIcon, Mail, MessageSquareText, Phone, ScanLine, UserPlus, UserRound } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { SCANNED_FRIEND } from "../data";
import { useDemo } from "../demoContext";
import { AppBar, AppButton, Group, IconBadge, IconButton, Scroll, Spinner } from "../components/ui";

type Stage = "camera" | "asking" | "receiving";

export function ScanScreen() {
  const { replace, say } = useDemo();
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
        title={stage === "camera" ? "Scan QR code" : "Live share"}
        actions={
          stage === "camera" ? (
            <IconButton label="Scan from photo" onClick={() => say("In the app, this picks a QR code from your photos.")}>
              <ImageIcon className="size-5.5" />
            </IconButton>
          ) : undefined
        }
      />
      {stage === "camera" ? (
        <div className="relative flex flex-1 flex-col overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#3a434f,#0d0f12_72%)]">
          <div className="flex flex-1 flex-col items-center justify-center px-6">
            <div className="relative aspect-square w-[74%] rounded-[14px] border-[3px] border-white">
              <span aria-hidden="true" className="try-scanline absolute inset-x-3 h-0.5 rounded-full bg-mint/80 shadow-[0_0_12px_2px_rgba(52,211,153,0.6)]" />
            </div>
            <p className="mt-6 rounded-[14px] bg-black/55 p-4 text-center text-sm text-white">Point your camera at someone’s SilenDot QR code.</p>
          </div>
          <div className="px-4 pb-4">
            <p className="mb-2 text-center text-[11.5px] font-semibold text-white/70">No camera in the demo. Tap a sample code:</p>
            <div className="grid gap-2">
              <SampleCode icon={<UserRound className="size-5" />} title="A friend’s QR" note="Ravi’s live code" onClick={() => setStage("asking")} />
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center bg-paper p-6 text-center">
          {stage === "asking" ? (
            <div className="try-pop flex flex-col items-center">
              <p className="font-display text-xl font-bold tracking-[-0.3px] text-ink">Waiting for them to tap your number</p>
              <p className="mt-2 text-sm font-medium text-muted">Show them this number. They tap it on their phone to share.</p>
              <p className="mt-6 font-display text-[56px] leading-none font-bold tracking-[6px] text-brand-500">47</p>
              <span className="mt-6">
                <Spinner />
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <Spinner size={32} />
              <p className="mt-4 text-base font-medium text-muted">Receiving…</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function SampleCode({ icon, title, note, onClick }: { icon: ReactNode; title: string; note: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 rounded-2xl bg-white/10 p-3 text-left text-white ring-1 ring-white/15 backdrop-blur transition hover:bg-white/15 active:scale-[0.98]"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-500">{icon}</span>
      <span className="min-w-0">
        <span className="block truncate text-[13px] font-bold">{title}</span>
        <span className="block truncate text-[11px] text-white/70">{note}</span>
      </span>
    </button>
  );
}

export function ActionChip({ icon, label, onClick }: { icon: ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-1.5 rounded-full bg-brand-50 px-3.5 py-2 text-[13px] font-bold text-brand-500 transition hover:bg-[#d3eee0]"
    >
      {icon}
      {label}
    </button>
  );
}

export function DetailRow({ label, value, actions }: { label: string; value: string; actions?: ReactNode }) {
  return (
    <div className="px-4 py-3.5">
      <p className="text-[13px] font-semibold text-muted">{label}</p>
      <p className="mt-1 text-base font-medium break-words text-ink">{value}</p>
      {actions && <div className="mt-2.5 flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function ScannedScreen() {
  const { saveContact, say, replace, contacts, emit } = useDemo();
  const friend = SCANNED_FRIEND;
  const saved = contacts.some((c) => c.id === friend.id);
  const opens = (what: string) => () => say(`In the app, this opens ${what}.`);

  const save = () => {
    if (saveContact(friend)) {
      say("Profile saved to SilenDot.");
      emit("contact-saved");
    }
  };

  return (
    <div className="flex h-full flex-col bg-paper">
      <AppBar title="Scanned details" />
      <div className="flex items-center gap-3 px-5 py-4">
        <IconBadge>
          <BadgeCheck className="size-5" />
        </IconBadge>
        <p className="text-base font-bold text-ink">SilenDot details</p>
      </div>
      <Scroll className="px-5">
        <Group>
          <DetailRow label="Full name" value={friend.name} />
          <DetailRow
            label="Primary phone"
            value={friend.phone}
            actions={
              <>
                <ActionChip icon={<Phone className="size-4" />} label="Call" onClick={opens("your dialler")} />
                <ActionChip icon={<MessageSquareText className="size-4" />} label="WhatsApp" onClick={opens("WhatsApp")} />
              </>
            }
          />
          <DetailRow label="Email" value={friend.email!} actions={<ActionChip icon={<Mail className="size-4" />} label="Email" onClick={opens("your mail app")} />} />
        </Group>
      </Scroll>
      <div className="flex flex-col gap-2 px-5 pt-4 pb-3">
        <AppButton
          disabled={saved}
          onClick={save}
          icon={saved ? <CircleCheck className="size-4.5" /> : <BookmarkPlus className="size-4.5" />}
        >
          {saved ? "Saved to SilenDot App" : "Save to SilenDot App"}
        </AppButton>
        <AppButton variant="secondary" icon={<UserPlus className="size-4.5" />} onClick={opens("your phone’s contacts")}>
          Save to Phone Contacts
        </AppButton>
        <AppButton variant="text" icon={<ScanLine className="size-4.5" />} onClick={() => replace({ name: "scan" })}>
          Scan another QR code
        </AppButton>
      </div>
    </div>
  );
}
