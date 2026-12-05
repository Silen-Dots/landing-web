import { usePlayWhenVisible } from "@/shared/motion";

const NUMBER = "98450 12345";
const QUEUE = ["q-q3", "q-q2", "q-q1"];

function Person({ className }: { className: string }) {
  return (
    <div className={`q-person ${className}`}>
      <span className="q-head" />
      <span className="q-body" />
    </div>
  );
}

export function QueueScene() {
  const ref = usePlayWhenVisible<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-demo
      role="img"
      aria-label={`A cashier asks for a name and phone number, the customer says ${NUMBER} out loud, and everyone in the queue hears it`}
      className="queue-scene rounded-3xl bg-paper ring-1 ring-line"
    >
      {QUEUE.map((q, i) => (
        <div key={q} className={`q-person q-queue ${q}`}>
          <span className="q-head" style={{ animationDelay: `${(2 - i) * 0.3}s` }} />
          <span className="q-body" />
          <span className="q-heard" style={{ animationDelay: `${(2 - i) * 0.3}s` }}>
            {NUMBER}
          </span>
        </div>
      ))}
      <Person className="q-customer" />
      <div className="q-bubble q-say">
        Asha, <b>{NUMBER}</b>
      </div>
      {[0, 0.35, 0.7].map((delay) => (
        <span key={delay} className="q-echo" style={{ animationDelay: `${delay}s` }} />
      ))}
      <div className="q-desk">
        <span className="q-till" />
      </div>
      <Person className="q-cashier" />
      <div className="q-bubble q-ask">Name and phone number?</div>
    </div>
  );
}
