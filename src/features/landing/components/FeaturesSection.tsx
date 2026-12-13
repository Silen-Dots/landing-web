import { ContactsSection } from "./ContactsSection";
import { CounterQuestions } from "./CounterQuestions";
import { LiveShareSection } from "./LiveShareSection";

const FEATURES = [
  { id: "billing", Panel: CounterQuestions },
  { id: "identity", Panel: LiveShareSection },
  { id: "contacts", Panel: ContactsSection },
];

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-title" className="border-b border-line bg-surface">
      <h2 id="features-title" className="sr-only">
        Features
      </h2>
      {FEATURES.map(({ id, Panel }, i) => (
        <div key={id} id={`feature-${id}`} className={i > 0 ? "border-t border-line" : undefined}>
          <Panel />
        </div>
      ))}
    </section>
  );
}
