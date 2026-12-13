import { ChevronsLeft, ChevronsRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Barcode } from "@/features/landing/components/Barcode";
import { barcodeSteps, businessFields, personalFields } from "../data";
import { useDemo, type BarcodeFrom } from "../demoContext";
import { ShareButton, ShareHeader } from "../components/ui";

const AMBER = "#F5C76B";
const AMBER_STRONG = "#F2B53A";

export function BarcodeScreen({
  keys,
  source,
  heading,
  subject,
  from,
}: {
  keys: string[];
  source: "personal" | "business";
  heading?: string;
  subject?: string;
  from: BarcodeFrom;
}) {
  const { details, goHome, emit, say } = useDemo();
  const pool = source === "business" ? businessFields(details) : personalFields(details);
  const fields = keys.map((k) => pool.find((f) => f.key === k)).filter((f) => f !== undefined);
  const { steps, groups } = barcodeSteps(fields);
  const [step, setStep] = useState(0);
  const [bright, setBright] = useState(false);
  const [second, setSecond] = useState(false);
  const chips = useRef<HTMLDivElement>(null);
  const groupIndex = groups.findIndex((g) => g.steps.includes(step));
  const group = groups[groupIndex];
  const current = steps[step];

  const shown = (label: string) => label;

  useEffect(() => {
    chips.current
      ?.querySelector<HTMLElement>(`[data-group="${groupIndex}"]`)
      ?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [groupIndex]);

  const go = (next: number) => {
    if (next < 0 || next >= steps.length) return;
    setStep(next);
    setSecond(false);
  };

  const finish = () => {
    emit(from === "custom" ? "custom-shared" : "counter-done");
    goHome();
    say("Done. The cashier has what they need, and nobody heard a thing.");
  };

  return (
    <div className="flex h-full flex-col bg-[#122542]">
      <ShareHeader bright={bright} onToggle={() => setBright((b) => !b)} />
      <div className={`flex min-h-0 flex-1 flex-col px-5 pt-5 pb-4 transition ${bright ? "brightness-125" : ""}`}>
      {heading && <h3 className="truncate text-center text-[18px] font-semibold text-white">{heading}</h3>}
      {subject && <p className="mt-2.5 truncate text-center text-[15px] font-semibold text-white">{subject}</p>}
      {groups.length > 1 && (
        <div ref={chips} className="try-scroll mt-4 flex gap-2 overflow-x-auto">
          {groups.map((g, i) => {
            const active = i === groupIndex;
            return (
              <button
                key={g.label + i}
                type="button"
                data-group={i}
                aria-pressed={active}
                aria-label={`Step ${i + 1}, ${shown(g.label)}`}
                onClick={() => !active && go(g.steps[0]!)}
                className="shrink-0 rounded-full border px-3.5 py-1.75 text-[14px] font-semibold whitespace-nowrap transition"
                style={{
                  background: active ? AMBER_STRONG : "rgba(255,255,255,0.06)",
                  borderColor: active ? AMBER_STRONG : "rgba(255,255,255,0.14)",
                  color: active ? "#122542" : "#a8b6c8",
                }}
              >
                {shown(g.label)}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex-1" />
        {current && (
          <div key={step} className="try-pop flex flex-col items-center">
            <div
              className="w-full rounded-[26px] border-4 bg-white px-5.5 pt-6.5 pb-5.5"
              style={{ borderColor: AMBER_STRONG, boxShadow: `0 10px 30px ${AMBER_STRONG}38` }}
            >
              <Barcode text={second && current.alt ? current.alt.value : current.value} className="h-27.5" />
            </div>
            <p className="mt-6 text-center text-base font-semibold text-white">
              {second && current.alt ? masked(current.alt.label, current.alt.value) : masked(shown(current.label), current.value)}
            </p>
            {current.alt && (
              <div role="group" aria-label="Which number" className="mt-4 flex rounded-full border border-white/15 bg-white/6 p-0.75">
                {["Primary", "Secondary"].map((label, i) => {
                  const on = (i === 1) === second;
                  return (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSecond(i === 1)}
                      className="rounded-full px-3 py-1 text-[12.5px] font-semibold transition"
                      style={{ background: on ? AMBER_STRONG : "transparent", color: on ? "#122542" : "#a8b6c8" }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
        {group && group.steps.length > 1 && (
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {group.steps.map((s) => {
              const active = s === step;
              const label = steps[s]!.label.replace(/^(Home |Business )/, "").replace(/^address /, "Address ");
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={active}
                  onClick={() => go(s)}
                  className="rounded-full border px-3 py-1.75 text-[12.5px] font-bold transition"
                  style={{
                    background: active ? `${AMBER_STRONG}29` : "transparent",
                    borderColor: active ? AMBER_STRONG : "rgba(255,255,255,0.18)",
                    color: active ? AMBER_STRONG : "#a8b6c8",
                  }}
                >
                  {label[0]!.toUpperCase() + label.slice(1)}
                </button>
              );
            })}
          </div>
        )}
        <div className="flex flex-1 items-center">
          {steps.length > 1 ? (
            <div className="flex w-full items-center py-4">
              <StepArrow label="Previous barcode" disabled={step === 0} onClick={() => go(step - 1)}>
                <ChevronsLeft className="size-9" />
              </StepArrow>
              <span className="flex-1 text-center text-base font-semibold" style={{ color: AMBER }} aria-live="polite">
                {step + 1} of {steps.length}
              </span>
              <StepArrow label="Next barcode" disabled={step === steps.length - 1} onClick={() => go(step + 1)}>
                <ChevronsRight className="size-9" />
              </StepArrow>
            </div>
          ) : (
            <div className="h-4" />
          )}
        </div>
      </div>

      <p className="text-center text-[12.5px] leading-snug font-medium text-on-ink-muted">
        {steps.length > 1
          ? "Ask the cashier to scan each barcode. Show them only to the person billing you."
          : "Ask the cashier to scan this. Show it only to the person billing you."}
      </p>
      <div className="mt-4">
        <ShareButton onClick={finish}>Done</ShareButton>
      </div>
      </div>
    </div>
  );
}

function masked(label: string, value: string) {
  const digits = value.replace(/\D/g, "");
  return /^\+?[\d\s-]+$/.test(value) && digits.length >= 10 ? `${label} : XXXXXX${digits.slice(-4)}` : label;
}

function StepArrow({ label, disabled, onClick, children }: { label: string; disabled: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={`grid size-14 place-items-center rounded-full transition active:scale-95 ${
        disabled ? "bg-white/4 text-white/25" : "bg-white/10 text-white hover:bg-white/15"
      }`}
    >
      {children}
    </button>
  );
}
