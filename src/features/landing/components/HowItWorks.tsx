import { reveal } from "@/shared/motion";
/** A real sequence, so the steps are numbered. */
const STEPS = [
  {
    title: "Save your details once",
    body: "Name, phones, email, address, work details and social links, plus any businesses you run. They stay encrypted on your phone.",
  },
  {
    title: "Pick a card",
    body: "Billing Counter for shops: Individual, Business or Custom. Identity Hub for people you meet: Personal, Social, Work or Custom.",
  },
  {
    title: "Show the code",
    body: "At the counter, one barcode per detail that any shop scanner reads, with no internet. For people, a live QR code that asks you before anything is sent.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <h2 {...reveal(0, "title")} className="max-w-[18ch] text-3xl font-bold tracking-tight sm:text-4xl">
        Three taps between you and the bill.
      </h2>

      <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
        {STEPS.map((step, i) => (
          <li key={step.title} {...reveal(i + 1, "step")} className="relative pt-6">
            <span aria-hidden="true" className="draw-line absolute inset-x-0 top-0 h-0.5 bg-ink" />
            <span className="text-sm font-bold text-brand-500">Step {i + 1}</span>
            <h3 className="mt-2 text-xl font-bold tracking-tight">{step.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{step.body}</p>
          </li>
        ))}
      </ol>

    </section>
  );
}
