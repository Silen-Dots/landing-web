import { reveal } from "@/shared/motion";

const QUESTIONS = [
  {
    q: "Does SilenDot upload my details?",
    a: "No. They’re stored encrypted on your phone and leave it only when you share them or back them up. SilenDot only counts scans anonymously: the date, the type of code, the phone type and a rough area, never what was scanned.",
  },
  {
    q: "Do I need the internet?",
    a: "Not at the billing counter: barcodes work offline. A live QR code for someone you meet needs the internet on both phones.",
  },
  {
    q: "Does the shop need to install anything?",
    a: "No. Any billing scanner that reads barcodes works. Each detail is its own barcode, so it lands in the right box. Shops can also make a free counter QR code on this site that tells customers which details to have ready. It needs no account and works offline.",
  },
  {
    q: "Can someone grab my code from behind me?",
    a: "Codes open blurred until you tap Show QR code, and a live code lasts 45 seconds. Even when scanned, a live code sends nothing until you tap the number on their screen. On Android, your details, codes and backups can’t be screenshotted or screen recorded.",
  },
  {
    q: "I lost my phone. Can I get my details back?",
    a: "Only from a backup or a phone-to-phone transfer you made earlier. Turn on Google Drive backups in Settings and SilenDot backs up daily, weekly or monthly, keeping your latest 3.",
  },
  {
    q: "I forgot my backup password.",
    a: "It can’t be recovered, by you or by us. That’s what keeps a backup safe. If you still have your phone, make a new backup with a new password.",
  },
  {
    q: "Can I see what changed?",
    a: "Yes. Menu → History lists changes to your details, businesses and contacts, plus backups and moves, from the last 90 days.",
  },
  {
    q: "I got interrupted while adding my details.",
    a: "What you typed is kept. Home shows Finish adding your details so you can pick up where you left off.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <h2 {...reveal(0, "title")} className="text-3xl font-bold tracking-tight sm:text-4xl">Questions.</h2>
      <div className="mt-10 divide-y divide-line border-y border-line">
        {QUESTIONS.map(({ q, a }, i) => (
          <details key={q} {...reveal(Math.min(i, 5))} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold transition-colors hover:text-brand-500 [&::-webkit-details-marker]:hidden">
              {q}
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-xl leading-none text-brand-500 ring-1 ring-line transition-[rotate,background-color,color] duration-500 ease-out-expo group-open:rotate-45 group-open:bg-brand-500 group-open:text-white"
              >
                +
              </span>
            </summary>
            <p className="mt-3 max-w-176 leading-relaxed text-muted transition-[opacity,translate] duration-500 ease-out-expo -translate-y-2 opacity-0 group-open:translate-y-0 group-open:opacity-100">{a}</p>
          </details>
        ))}
      </div>
      <p className="mt-8 text-muted">
        Something else?{" "}
        <a href="mailto:support@silendot.com" className="font-semibold text-brand-500 hover:text-ink">
          support@silendot.com
        </a>
      </p>
    </section>
  );
}
