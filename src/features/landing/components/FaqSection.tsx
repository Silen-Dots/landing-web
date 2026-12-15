import { ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { reveal } from "@/shared/motion";

const GROUPS: { title: string; questions: [string, string][] }[] = [
  {
    title: "Getting started",
    questions: [
      ["Do I need an account?", "No. There is no sign-up and no login. Your details are stored encrypted on this phone only."],
      ["Is SilenDot free?", "Yes, SilenDot is free to use."],
      [
        "Does SilenDot need the internet?",
        "Billing Counter barcodes and file backups work without the internet. Live QR codes, moving to a new phone and cloud backups need a connection.",
      ],
      [
        "How do I add my details?",
        "On Home tap Add your details. Fill in only what you want to share. You can keep one set of your own details and edit them any time.",
      ],
      [
        "Can I add my shop or company?",
        "Yes. On Home tap Add your business to add its name, GSTIN, phones, email, address, website and social links. After that it has its own Business tab, where you can add more than one business and share from one at a time.",
      ],
      [
        "What if I leave a form without saving?",
        "SilenDot asks first and lists what you changed. Tap Save to keep it or Discard to leave without it. Nothing you typed is kept after you leave.",
      ],
      ["How do I see the app tour again?", "Open Learn to use from the menu and tap Take the app tour."],
    ],
  },
  {
    title: "Sharing",
    questions: [
      [
        "What is the difference between Billing Counter and Identity Hub?",
        "Billing Counter shows one barcode per detail that any shop scanner reads, with no internet. Identity Hub shows a live QR code for people you meet, and sends your details only after you confirm.",
      ],
      [
        "How does a live QR code work?",
        "The code holds nothing but a one-time key. When someone scans it, their screen shows a two-digit number. Tap the same number on your phone and only the details you picked are sent, encrypted end to end.",
      ],
      ["My live QR code expired.", "Live QR codes last 45 seconds, so an old code can’t be reused. Tap Show a new code."],
      [
        "I tapped the wrong number. Was anything shared?",
        "No. If the number doesn’t match their screen, nothing is sent. Show a new code to try again.",
      ],
      [
        "Can I choose exactly what to share?",
        "Yes. Pick Custom and tick only the details you want. Only what you tick goes into the code.",
      ],
      [
        "Why is a detail too long for a barcode?",
        "A barcode carries up to 32 characters. Shorten it, move the rest to the next line, or share it with a QR code instead.",
      ],
      [
        "Does the shop need SilenDot to scan my barcode?",
        "No. Any normal shop barcode scanner reads them. Show them only to the person billing you.",
      ],
    ],
  },
  {
    title: "Scanning and contacts",
    questions: [
      ["Why does SilenDot need my camera?", "Only to scan codes. Nothing the camera sees is saved."],
      [
        "Can I scan a QR code from a photo?",
        "Yes. On the scan screen tap Scan from photo and pick the picture from your gallery.",
      ],
      ["How do I save someone I scanned?", "After scanning their code, choose Save to SilenDot to keep them in Contacts."],
      [
        "I deleted a contact by mistake.",
        "Deleted contacts stay in the trash for 30 days. Open the trash from Contacts and restore it.",
      ],
      [
        "Why did I get a birthday reminder?",
        "SilenDot reminds you on the birthday of someone you saved, and before a contact leaves the trash. Reminders show up in Notifications.",
      ],
    ],
  },
  {
    title: "Backup and new phone",
    questions: [
      [
        "I lost my phone. Can I get my details back?",
        "Only from a backup or a phone-to-phone transfer you made earlier. SilenDot keeps no copy anywhere else.",
      ],
      [
        "I forgot my backup password.",
        "It can’t be recovered, by you or by us. If you still have the old phone, make a new backup with a new password.",
      ],
      [
        "How do I back up my details?",
        "Go to Menu › Backup. Save to Google Drive or iCloud, or save a password-locked file to keep in Files, Drive or email.",
      ],
      [
        "Can backups run automatically?",
        "Yes. Turn on auto backup for a cloud and choose daily, weekly or monthly. The newest 3 backups are kept.",
      ],
      [
        "Can the cloud service read my backup?",
        "No. Every backup is locked with your password before it leaves the phone, and goes straight to your own account.",
      ],
      ["I changed my backup password. Do old backups still open?", "Yes, with the old password. New backups use the new one."],
      [
        "How do I move to a new phone?",
        "On the new phone go to Menu › Transfer › Receive from old phone. On the old phone go to Menu › Transfer › Send to new phone and scan the code. Check both phones show the same 4 digits, then tap Send everything.",
      ],
      [
        "Will restoring or moving delete what is on this phone?",
        "Yes. Restoring a backup or moving from an old phone replaces what is on this phone.",
      ],
    ],
  },
  {
    title: "Privacy and security",
    questions: [
      [
        "Can SilenDot see my details?",
        "No. Your details are stored encrypted on your phone. Live shares and transfers pass through our relay encrypted end to end, and the relay can’t read or store them.",
      ],
      [
        "Why does SilenDot ask for my MPIN or fingerprint?",
        "App lock is always on. SilenDot asks when you open it, and again after 15 minutes away. Your fingerprint or face never reaches SilenDot.",
      ],
      [
        "What is the activity log?",
        "A list of every change to your details, businesses and contacts, with what changed and when. It stays on this phone and keeps the last 90 days.",
      ],
      [
        "How do I delete all my data?",
        "Open the menu and tap Erase my data. This erases everything SilenDot keeps on this phone. Back up first if you want to keep anything.",
      ],
    ],
  },
];

export function FaqSection() {
  const [active, setActive] = useState(0);
  const group = GROUPS[active]!;
  const [open, setOpen] = useState<string[]>([]);
  const allOpen = group.questions.every(([q]) => open.includes(q));
  const pick = (i: number, e: MouseEvent<HTMLButtonElement>) => {
    setActive(i);
    const chip = e.currentTarget;
    const row = chip.parentElement;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const chipBox = chip.getBoundingClientRect();
    const rowBox = row.getBoundingClientRect();
    row.scrollTo({
      left: row.scrollLeft + chipBox.left - rowBox.left - (rowBox.width - chipBox.width) / 2,
      behavior: "smooth",
    });
  };
  const expandButton = (className: string) => (
    <button
      type="button"
      onClick={toggleAll}
      aria-controls={`faq-panel-${active}`}
      aria-expanded={allOpen}
      className={`-mr-3 items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap text-brand-500 transition-colors hover:bg-brand-50 hover:text-ink ${className}`}
    >
      {allOpen ? <ChevronsDownUp aria-hidden="true" className="size-4" /> : <ChevronsUpDown aria-hidden="true" className="size-4" />}
      {allOpen ? "Collapse all" : "Expand all"}
    </button>
  );
  const toggleAll = () => {
    const qs = group.questions.map(([q]) => q);
    setOpen((current) => (allOpen ? current.filter((q) => !qs.includes(q)) : [...new Set([...current, ...qs])]));
  };
  return (
    <section id="faq" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-x-16 lg:py-28">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="flex items-center justify-between gap-4">
          <h2 {...reveal(0, "title")} className="text-3xl font-bold tracking-tight sm:text-4xl">
            Questions.
          </h2>
          {expandButton("inline-flex lg:hidden")}
        </div>
        <div
          {...reveal(1)}
          role="tablist"
          aria-label="Question topics"
          className="scroll-row -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:px-0 sm:mask-none lg:flex-col lg:gap-1"
        >
          {GROUPS.map((g, i) => (
            <button
              key={g.title}
              type="button"
              role="tab"
              id={`faq-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`faq-panel-${i}`}
              onClick={(e) => pick(i, e)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:rounded-xl lg:py-3 lg:text-left lg:text-base ${
                i === active
                  ? "bg-ink text-white"
                  : "bg-paper text-ink ring-1 ring-line hover:ring-ink/30 lg:bg-transparent lg:text-muted lg:ring-0 lg:hover:bg-surface lg:hover:text-ink"
              }`}
            >
              {g.title}
            </button>
          ))}
        </div>
        <p className="mt-8 hidden text-muted lg:block">
          Something else?{" "}
          <a href="mailto:support@silendot.com" className="font-semibold text-brand-500 hover:text-ink">
            support@silendot.com
          </a>
        </p>
      </div>
      <div>
        <div className="hidden justify-end lg:flex">{expandButton("inline-flex")}</div>
        <div {...reveal(2)}>
          {GROUPS.map((g, i) => (
            <div
              key={g.title}
              id={`faq-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`faq-tab-${i}`}
              hidden={i !== active}
              className="mt-4 divide-y divide-line border-y border-line lg:mt-2"
            >
              {g.questions.map(([q, a]) => (
                <details
                  key={q}
                  open={open.includes(q)}
                  onToggle={(e) => {
                    const isOpen = e.currentTarget.open;
                    setOpen((current) =>
                      isOpen ? (current.includes(q) ? current : [...current, q]) : current.filter((x) => x !== q),
                    );
                  }}
                  className="group py-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium transition-colors sm:gap-6 sm:text-lg hover:text-brand-500 [&::-webkit-details-marker]:hidden">
                    {q}
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-xl leading-none text-brand-500 ring-1 ring-line transition-[rotate,background-color,color] duration-500 ease-out-expo group-open:rotate-45 group-open:bg-brand-500 group-open:text-white"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-176 leading-relaxed text-muted transition-[opacity,translate] duration-500 ease-out-expo -translate-y-2 opacity-0 group-open:translate-y-0 group-open:opacity-100">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-8 text-muted lg:hidden">
          Something else?{" "}
          <a href="mailto:support@silendot.com" className="font-semibold text-brand-500 hover:text-ink">
            support@silendot.com
          </a>
        </p>
      </div>
    </section>
  );
}
