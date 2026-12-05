import {
  ArrowLeftRight,
  BookmarkPlus,
  ChevronDown,
  ChevronRight,
  Code,
  DatabaseBackup,
  Gavel,
  History,
  ListChecks,
  Lock,
  Mail,
  MessageSquareText,
  Pencil,
  Radio,
  ScanLine,
  Send,
  ShieldCheck,
  Store,
  UserPlus,
  Columns3,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { SUPPORT_EMAIL } from "@/shared/config/links";
import { useDemo, type ActivityEntry, type MenuPage } from "../demoContext";
import { AppBar, AppButton, Chip, Group, Scroll, SectionTitle, Switch } from "../components/ui";

const TITLES: Record<MenuPage, string> = {
  history: "Activity log",
  legal: "Legal and policies",
  learn: "Learn to use",
  support: "Customer support",
  feedback: "Feedback",
  settings: "Settings",
};

export function MenuScreen({ page }: { page: MenuPage }) {
  return (
    <div className="flex h-full flex-col bg-paper">
      <AppBar title={TITLES[page]} />
      {page === "history" && <HistoryPage />}
      {page === "legal" && <LegalPage />}
      {page === "learn" && <LearnPage />}
      {page === "support" && <SupportPage />}
      {page === "feedback" && <FeedbackPage />}
      {page === "settings" && <SettingsPage />}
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
          body="Personal, Social, Work or Custom, for people you meet. The live QR code holds nothing: when someone scans it, tap the two-digit number their screen shows. A code lasts 45 seconds."
        />
        <HelpRow icon={<ListChecks />} title="Custom" body="Tick exactly what goes into the code. Aadhaar, passport and driving licence numbers never do." />
      </Group>
      <SectionTitle>Receive and keep</SectionTitle>
      <Group>
        <HelpRow
          icon={<ScanLine />}
          title="Scan a code"
          body="Tap the green button in the middle. Save what you scanned to Contacts or to your phone. A shop’s counter code lists the details it asks for; tap Show barcode."
        />
        <HelpRow
          icon={<MessageSquareText />}
          title="Contacts"
          body="Swipe a contact left to call, or email when there is no number. Press and hold to select and move to the trash, which keeps them for 30 days."
        />
      </Group>
      <SectionTitle>Keep it safe</SectionTitle>
      <Group>
        <HelpRow icon={<Lock />} title="App lock" body="Turn it on in Settings to ask for your fingerprint, face or phone PIN." />
        <HelpRow
          icon={<ArrowLeftRight />}
          title="Back up or move phones"
          body="Your details are only on this phone. In Settings, Transfer moves them to a new phone, and Backup saves them to Google Drive, iCloud or a password-locked file."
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
  const { openPage, pop } = useDemo();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Scroll className="px-5 pt-6 pb-6">
      <Group>
        <LinkTile icon={<Mail />} title="Email support" subtitle={SUPPORT_EMAIL} href={`mailto:${SUPPORT_EMAIL}?subject=SilenDot%20support`} />
        <LinkTile
          icon={<MessageSquareText />}
          title="Send feedback"
          subtitle="Ideas, problems, anything"
          onClick={() => {
            pop();
            openPage("feedback");
          }}
        />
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

const KINDS = ["Idea", "Problem", "Praise"] as const;

function FeedbackPage() {
  const { say, pop } = useDemo();
  const [kind, setKind] = useState<(typeof KINDS)[number]>("Idea");
  const [message, setMessage] = useState("");
  return (
    <>
      <Scroll className="px-5 pt-6 pb-4">
        <p className="text-[15.5px] font-bold text-ink">What’s it about?</p>
        <div className="mt-2 flex gap-2">
          {KINDS.map((k) => (
            <Chip key={k} selected={kind === k} onClick={() => setKind(k)}>
              {k}
            </Chip>
          ))}
        </div>
        <label className="mt-6 block">
          <span className="sr-only">Your feedback</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={6}
            maxLength={1000}
            placeholder="Tell us what you think, or what went wrong"
            className="w-full resize-none rounded-[14px] border border-line bg-surface px-4 py-4.5 text-base font-medium text-ink outline-none placeholder:text-muted focus:border-ink focus:ring-1 focus:ring-ink"
          />
        </label>
        <p className="mt-4 text-[12.5px] font-medium text-muted">
          This opens your email app with your message filled in. Nothing is sent until you send it there.
        </p>
      </Scroll>
      <div className="px-4 pt-2 pb-4">
        <AppButton
          icon={<Send className="size-4.5" />}
          disabled={message.trim().length === 0}
          onClick={() => {
            window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`SilenDot feedback: ${kind}`)}&body=${encodeURIComponent(message)}`;
            say("Opening your email app.");
            pop();
          }}
        >
          Send feedback
        </AppButton>
      </div>
    </>
  );
}

function SettingsPage() {
  const { appLock, setAppLock, say, openPage } = useDemo();
  return (
    <Scroll className="px-5 pb-6">
      <SectionTitle>Security</SectionTitle>
      <Group>
        <LinkTile
          icon={<Lock />}
          title="App lock"
          subtitle="Ask for fingerprint, face or phone PIN to open SilenDot"
          onClick={() => {
            setAppLock(!appLock);
            say(appLock ? "App lock is off." : "App lock is on. SilenDot will ask for your fingerprint, face or PIN.");
          }}
          trailing={<Switch on={appLock} />}
        />
      </Group>
      <SectionTitle>Your data</SectionTitle>
      <Group>
        <LinkTile
          icon={<ArrowLeftRight />}
          title="Transfer"
          subtitle="Move everything to a new phone"
          onClick={() => say("In the app, Transfer moves everything to a new phone, encrypted end to end.")}
        />
        <LinkTile
          icon={<DatabaseBackup />}
          title="Backup"
          subtitle="Cloud or a password-locked file, or restore one"
          onClick={() => say("In the app, Backup saves to Google Drive, iCloud or a password-locked file.")}
        />
        <LinkTile
          icon={<History />}
          title="Activity log"
          subtitle="Every change to your details, with what changed and when"
          onClick={() => openPage("history")}
        />
      </Group>
      <SectionTitle>How sharing works</SectionTitle>
      <Group>
        <HelpRow icon={<ShieldCheck />} title="Yours, encrypted" body="Details are stored encrypted on this phone only. There is no account and none of your details are uploaded." />
        <HelpRow icon={<ListChecks />} title="You pick each time" body="Only the details you tick go into the code." />
        <HelpRow
          icon={<Columns3 />}
          title="QR Code or barcodes"
          body="A QR Code holds nothing until you tap the number on their screen. Barcodes hold one detail each, scanned one by one."
        />
        <HelpRow
          icon={<Radio />}
          title="Live, with your say-so"
          body="A Live code holds nothing. When someone scans it you are asked first, and only what you picked is sent, encrypted end to end, once you tap the number on their screen."
        />
      </Group>
      <MakerCredit />
    </Scroll>
  );
}
