import { Fragment } from "react";

export type CounterQuestion = { ask: string; lead?: string; secret: string };

const QUEUE = ["q-q3", "q-q2", "q-q1"];

const QR = [
  "1110111",
  "1010101",
  "1110111",
  "0001000",
  "1101011",
  "0110110",
  "1011101",
];

function Person({ className }: { className: string }) {
  return (
    <div className={`q-person ${className}`}>
      <span className="q-head" />
      <span className="q-body" />
    </div>
  );
}

function PassCode() {
  return (
    <svg viewBox="0 0 7 7" className="q-pass-code" aria-hidden="true">
      {QR.flatMap((row, y) =>
        [...row].map((bit, x) => (bit === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null)),
      )}
    </svg>
  );
}

export function QueueScene({
  question,
  silent,
  playKey,
}: {
  question: CounterQuestion;
  silent: boolean;
  playKey: number;
}) {
  const said = `${question.lead ?? ""}${question.secret}`;
  return (
    <div className="queue-wrap">
      <div
        role="img"
        aria-label={
          silent
            ? `A cashier asks “${question.ask}”, the customer shows a SilenDot code instead, and the queue hears nothing`
            : `A cashier asks “${question.ask}”, the customer says ${said} out loud, and everyone in the queue hears it`
        }
        className={`queue-scene rounded-3xl bg-paper ring-1 ring-line ${silent ? "is-silent" : ""}`}
      >
        <Fragment key={`${playKey}-${silent}`}>
          {QUEUE.map((q, i) => (
            <div key={q} className={`q-person q-queue ${q}`}>
              <span className="q-head" style={{ animationDelay: `${(2 - i) * 0.3}s` }} />
              <span className="q-body" />
              <span className="q-heard" style={{ animationDelay: `${(2 - i) * 0.3}s` }}>
                {silent ? "· · ·" : question.secret}
              </span>
            </div>
          ))}
          <Person className="q-customer" />
          {silent ? (
            <div className="q-pass">
              <PassCode />
            </div>
          ) : (
            <>
              <div className="q-bubble q-say">
                {question.lead}
                <b>{question.secret}</b>
              </div>
              {[0, 0.35, 0.7].map((delay) => (
                <span key={delay} className="q-echo" style={{ animationDelay: `${delay}s` }} />
              ))}
            </>
          )}
          <div className="q-desk">
            <span className="q-till">{silent && <span className="q-scanned">Scanned ✓</span>}</span>
          </div>
          <Person className="q-cashier" />
          <div className="q-bubble q-ask">{question.ask}</div>
        </Fragment>
      </div>
    </div>
  );
}
