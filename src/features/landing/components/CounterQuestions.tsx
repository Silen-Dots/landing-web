import { useEffect, useState, type CSSProperties } from "react";
import { reveal, usePlayWhenVisible } from "@/shared/motion";
import { prefersMotion } from "@/shared/motion/prefersMotion";
import { QueueScene, type CounterQuestion } from "./QueueScene";

const QUESTIONS: CounterQuestion[] = [
  { ask: "Name and phone number?", lead: "Asha, ", secret: "98450 12345" },
  { ask: "Phone number for the bill?", secret: "98450 12345" },
  { ask: "Name on the order?", secret: "Asha" },
  { ask: "Delivery address?", secret: "14 Lake View Road" },
  { ask: "Email for the invoice?", secret: "asha@example.com" },
];

const LOOP_MS = 7000;

export function CounterQuestions() {
  const [still] = useState(() => !prefersMotion());
  const [step, setStep] = useState(0);
  const [silent, setSilent] = useState(false);
  const [run, setRun] = useState(0);
  const stage = usePlayWhenVisible<HTMLDivElement>();

  useEffect(() => {
    const el = stage.current;
    if (still || !el) return;
    const timer = window.setTimeout(() => {
      if (el.hasAttribute("data-playing")) setStep((s) => (s + 1) % QUESTIONS.length);
      setRun((r) => r + 1);
    }, LOOP_MS);
    return () => window.clearTimeout(timer);
  }, [still, run, stage]);

  const pick = (i: number) => {
    setStep(i);
    setRun((r) => r + 1);
  };

  const answer = (quiet: boolean) => {
    setSilent(quiet);
    setRun((r) => r + 1);
  };

  return (
    <section className="border-y border-line bg-surface">
      <div
        ref={stage}
        data-demo
        style={{ "--q-loop": `${LOOP_MS}ms` } as CSSProperties}
        className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:py-14"
      >
        <div>
          <h2 {...reveal(0, "title")} className="max-w-[16ch] text-3xl font-bold tracking-tight sm:text-4xl">
            Everyone in the queue hears the answer.
          </h2>
          <p {...reveal(1)} className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
            Supermarkets and pharmacies ask for your details out loud, with a queue behind you. Once you’ve said
            your number, you can’t take it back.
          </p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Questions asked at the counter">
            {QUESTIONS.map((question, i) => {
              const on = i === step;
              return (
                <li key={question.ask} {...reveal(i + 2, "zoom")} className="origin-bottom-left">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => pick(i)}
                    className={`relative overflow-hidden rounded-2xl rounded-bl-md px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                      on ? "bg-ink text-white" : "bg-paper ring-1 ring-line hover:ring-ink/30"
                    }`}
                  >
                    {question.ask}
                    {on && !still && <span key={run} className="q-chip-progress" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </ul>

          <div
            role="group"
            aria-label="How you answer"
            className="mt-4 inline-flex rounded-full bg-paper p-1 text-sm font-semibold ring-1 ring-line"
          >
            {[
              { quiet: false, label: "Say it out loud" },
              { quiet: true, label: "Show SilenDot" },
            ].map(({ quiet, label }) => {
              const on = silent === quiet;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => answer(quiet)}
                  className={`rounded-full px-4 py-1.5 transition-colors duration-200 ${
                    on ? (quiet ? "bg-brand-500 text-white" : "bg-ink text-white") : "text-muted hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div {...reveal(0, "zoom")}>
          <QueueScene question={QUESTIONS[step]!} silent={silent} playKey={run} />
        </div>
      </div>
    </section>
  );
}
