import {
  ArrowLeftRight,
  BookmarkPlus,
  ChevronDown,
  ChevronRight,
  Code,
  DatabaseBackup,
  Gavel,
  ListChecks,
  Lock,
  Mail,
  MessageSquareText,
  Pencil,
  Radio,
  ScanLine,
  ShieldCheck,
  Store,
  UserPlus,
  Columns3,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { SUPPORT_EMAIL } from "@/shared/config/links";
import { useDemo, type ActivityEntry, type MenuPage } from "../demoContext";
import { AppBar, Group, Scroll, SectionTitle } from "../components/ui";

const TITLES: Record<MenuPage, string> = {
  history: "Activity log",
  learn: "Learn to use",
  backup: "Backup",
  transfer: "Transfer",
  legal: "Legal and policies",
  support: "Customer support",
};

export function MenuScreen({ page }: { page: MenuPage }) {
  return (
    <div className="flex h-full flex-col bg-paper">
      <AppBar title={TITLES[page]} />
      {page === "history" && <HistoryPage />}
      {page === "legal" && <LegalPage />}
      {page === "learn" && <LearnPage />}
      {page === "support" && <SupportPage />}
      {page === "backup" && <BackupPage />}
      {page === "transfer" && <TransferPage />}
    </div>
  );
}

function HelpRow({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <div className="flex items-start gap-3.5 p-4">
      <span className="text-ink [&>svg]:size-5.5">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15.5px] font-bold text-ink">{title}</span>
        <span className="mt-0.5 block text-sm font-medium text-muted">{body}</span>
      </span>
    </div>
  );
}

function LinkTile({
  icon,
  title,
  subtitle,
  onClick,
  href,
  trailing,
}: {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  onClick?: () => void;
  href?: string;
  trailing?: ReactNode;
}) {
  const inner = (
    <>
      <span className="text-ink [&>svg]:size-6">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15.5px] font-bold text-ink">{title}</span>
        {subtitle && <span className="block text-sm font-medium text-muted">{subtitle}</span>}
      </span>
      {trailing ?? <ChevronRight className="size-6 text-muted" />}
    </>
  );
  const cls = "flex min-h-14 w-full items-center gap-4 px-4 py-3 text-left transition hover:bg-paper/60";
  if (href)
    return (
      <a href={href} target={href.startsWith("/") ? "_blank" : undefined} className={cls}>
        {inner}
      </a>
    );
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

function MakerCredit() {
  return <p className="pt-8 text-center text-[13px] font-medium tracking-wide text-muted">Product by Vyomnexara Consulting LLP</p>;
}

const ENTRY_ICON: Record<ActivityEntry["kind"], { icon: ReactNode; tone: string }> = {
  created: { icon: <UserPlus className="size-5" />, tone: "text-brand-500" },
  updated: { icon: <Pencil className="size-5" />, tone: "text-ink" },
  saved: { icon: <BookmarkPlus className="size-5" />, tone: "text-brand-500" },
};

function EntryTile({ entry }: { entry: ActivityEntry }) {
  const [open, setOpen] = useState(false);
  const count = entry.changes?.length ?? 0;
  const body = (
    <div className="flex items-start gap-3 px-4 py-3.5 text-left">
      <span className={`mt-0.5 ${ENTRY_ICON[entry.kind].tone}`}>{ENTRY_ICON[entry.kind].icon}</span>
      <span className="min-w-0 flex-1">
        <span className="flex items-start gap-2">
          <span className="flex-1 text-[15.5px] font-bold text-ink">{entry.text}</span>
          <span className="text-[12.5px] font-medium text-muted">{entry.time}</span>
        </span>
        {count > 0 &&
          (open ? (
            entry.changes!.map((c) => (
              <span key={c} className="mt-1 block text-sm font-medium text-ink">
                Changed <b>{c}</b>
              </span>
            ))
          ) : (
            <span className="mt-0.5 flex items-center text-[12.5px] font-medium text-muted">
              {count === 1 ? "1 change" : `${count} changes`}
              <ChevronDown className="size-4.5" />
            </span>
          ))}
      </span>
    </div>
  );
  if (count === 0) return body;
  return (
    <button type="button" onClick={() => setOpen((o) => !o)} className="block w-full transition hover:bg-paper/60">
      {body}
    </button>
  );
}

function HistoryPage() {
  const { activity } = useDemo();
  const days = [...new Set(activity.map((a) => a.day))];
  return (
    <Scroll className="px-5 pb-6">
      {days.map((day) => (
        <div key={day}>
          <SectionTitle color="text-[#122542]">{day}</SectionTitle>
          <Group>
            {activity
              .filter((a) => a.day === day)
              .map((a) => (
                <EntryTile key={a.id} entry={a} />
              ))}
          </Group>
        </div>
      ))}
      <p className="pt-4 text-center text-[12.5px] font-medium text-muted">Edit your details or save a contact and it shows up here.</p>
    </Scroll>
  );
}

function LegalPage() {
  const { say } = useDemo();
  return (
    <Scroll className="px-5 pt-6 pb-6">
      <Group>
        <LinkTile icon={<ShieldCheck />} title="Privacy policy" subtitle="What stays on your phone, and what doesn’t" href="/privacy" />
        <LinkTile icon={<Gavel />} title="Terms of use" href="/terms" />
        <LinkTile icon={<Code />} title="Open-source licences" onClick={() => say("In the app, this lists the open-source licences.")} />
      </Group>
      <MakerCredit />
    </Scroll>
  );
}

function LearnPage() {
  return (
    <Scroll className="px-5 pb-6">
      <SectionTitle>Get started</SectionTitle>
      <Group>
        <HelpRow icon={<UserPlus />} title="1. Add your details" body="On Home tap Add your details. Fill in only what you want to share." />
        <HelpRow
          icon={<Store />}
          title="2. Add a business (optional)"
          body="On the Business tab tap + to add your shop or company: name, GSTIN, phones, email and address."
        />
      </Group>
      <SectionTitle>Share without saying it</SectionTitle>
      <Group>
        <HelpRow
          icon={<Columns3 />}
          title="Billing Counter"
          body="Individual, Business or Custom. One barcode per detail that any shop scanner reads, with no internet. Show them one at a time, only to the person billing you."
        />
        <HelpRow
          icon={<Radio />}
          title="Identity Hub"
          body="Basic, Social, Work or Custom, for people you meet. The live QR code holds nothing: when someone scans it, tap the two-digit number their screen shows. A code lasts 45 seconds."
        />
        <HelpRow icon={<ListChecks />} title="Custom" body="Tick exactly what goes into the code." />
      </Group>
      <SectionTitle>Receive and keep</SectionTitle>
      <Group>
        <HelpRow
          icon={<ScanLine />}
          title="Scan a code"
          body="Tap the green button in the middle. Save what you scanned to Contacts or to your phone."
        />
        <HelpRow
          icon={<MessageSquareText />}
          title="Contacts"
          body="Swipe a contact left to call, or email when there is no number. Press and hold to select and move to the trash, which keeps them for 30 days."
        />
      </Group>
      <SectionTitle>Keep it safe</SectionTitle>
      <Group>
        <HelpRow icon={<Lock />} title="App lock" body="SilenDot asks for your fingerprint, face or phone PIN when you open it, and again after 15 minutes away." />
        <HelpRow
          icon={<ArrowLeftRight />}
          title="Back up or move phones"
          body="Your details are only on this phone. In the menu, Transfer moves them to a new phone, and Backup saves them to Google Drive, iCloud or a password-locked file."
        />
      </Group>
    </Scroll>
  );
}

const FAQ = [
  ["I lost my phone. Can I get my details back?", "Only from a backup or a phone-to-phone transfer you made earlier. SilenDot keeps no copy anywhere else."],
  ["I forgot my backup password.", "It can’t be recovered, by you or by us. If you still have the old phone, make a new backup with a new password."],
  ["My live code expired.", "Live codes last 45 seconds, so an old code can’t be reused. Tap Show a new code."],
  ["Why does SilenDot need my camera?", "Only to scan codes. Nothing the camera sees is saved."],
];

function SupportPage() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Scroll className="px-5 pt-6 pb-6">
      <Group>
        <LinkTile icon={<Mail />} title="Email support" subtitle={SUPPORT_EMAIL} href={`mailto:${SUPPORT_EMAIL}?subject=SilenDot%20support`} />
      </Group>
      <SectionTitle>Common questions</SectionTitle>
      <Group>
        {FAQ.map(([q, a], i) => (
          <div key={q}>
            <button
              type="button"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center gap-3 px-4 py-4 text-left hover:bg-paper/60"
            >
              <span className="flex-1 text-[15.5px] font-bold text-ink">{q}</span>
              <ChevronDown className={`size-6 shrink-0 text-muted transition ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && <p className="px-4 pb-4 text-sm font-medium text-muted">{a}</p>}
          </div>
        ))}
      </Group>
    </Scroll>
  );
}

function BackupPage() {
  const { say } = useDemo();
  return (
    <Scroll className="px-5 pb-6">
      <SectionTitle>Cloud</SectionTitle>
      <Group>
        <LinkTile
          icon={<DatabaseBackup />}
          title="Back up to Google Drive or iCloud"
          subtitle="Back up now or automatically, daily, weekly or monthly"
          onClick={() => say("In the app, this backs up to your own Google Drive or iCloud, locked with your password.")}
        />
        <LinkTile
          icon={<DatabaseBackup />}
          title="Restore from Google Drive or iCloud"
          subtitle="Replace what’s here with a backup from the cloud"
          onClick={() => say("In the app, this brings back a backup from your Google Drive or iCloud.")}
        />
      </Group>
      <SectionTitle>Backup file</SectionTitle>
      <Group>
        <LinkTile
          icon={<DatabaseBackup />}
          title="Back up to a file"
          subtitle="A password-locked file to keep in Files, Drive or email"
          onClick={() => say("In the app, this saves a password-locked backup file.")}
        />
        <LinkTile
          icon={<DatabaseBackup />}
          title="Restore from a backup file"
          subtitle="Replace what’s here with a backup"
          onClick={() => say("In the app, this opens a backup file and asks for its password.")}
        />
      </Group>
    </Scroll>
  );
}

function TransferPage() {
  const { say } = useDemo();
  return (
    <Scroll className="px-5 pb-6">
      <SectionTitle>Phone to phone</SectionTitle>
      <Group>
        <LinkTile
          icon={<ArrowLeftRight />}
          title="Move to a new phone"
          subtitle="Send everything to your new phone, encrypted end to end"
          onClick={() => say("In the app, this shows a code for your new phone to scan.")}
        />
        <LinkTile
          icon={<ArrowLeftRight />}
          title="Move from old phone"
          subtitle="Bring everything over from the phone you used before"
          onClick={() => say("In the app, this scans the code your old phone shows.")}
        />
      </Group>
    </Scroll>
  );
}
