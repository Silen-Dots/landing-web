import QRCode from "qrcode";
import { Ban, Check, CircleCheck, EyeOff } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { businessQrFields, HUB_PRESETS, liveFields, presetFields, type PresetId, type ShareField } from "../data";
import { useDemo } from "../demoContext";
import { Dialog, ShareButton, ShareHeader, Spinner, TextButton } from "../components/ui";

const LIFETIME = 45;
const REQUEST_AFTER = 4;
const MATCH_CODE = 47;
const CHOICES = [83, MATCH_CODE, 29];

type Phase = "live" | "asking" | "sending" | "shared" | "denied" | "wrong";

interface Choice {
  name: string;
  fields: ShareField[];
}

const FINDER = 7;

function AppQr({ value, label, className = "" }: { value: string; label: string; className?: string }) {
  const { size, cells } = useMemo(() => {
    const { modules } = QRCode.create(value, { errorCorrectionLevel: "H" });
    const n = modules.size;
    const logo = Math.ceil(n * 0.24);
    const from = Math.floor((n - logo) / 2);
    const out: [number, number][] = [];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const finder = (x < FINDER && y < FINDER) || (x >= n - FINDER && y < FINDER) || (x < FINDER && y >= n - FINDER);
        const centre = x >= from && x < from + logo && y >= from && y < from + logo;
        if (modules.get(x, y) && !finder && !centre) out.push([x, y]);
      }
    }
    return { size: n, cells: out };
  }, [value]);
  const finders: [number, number][] = [
    [0, 0],
    [size - FINDER, 0],
    [0, size - FINDER],
  ];
  const logo = size * 0.22;
  const mid = size / 2;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} className={className}>
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width={0.84} height={0.84} rx={0.22} fill="#0B2545" />
      ))}
      {finders.map(([fx, fy]) => (
        <g key={`${fx}-${fy}`}>
          <path
            fillRule="evenodd"
            fill="#0B2545"
            d={`M${fx + 1.8} ${fy}h3.4a1.8 1.8 0 0 1 1.8 1.8v3.4a1.8 1.8 0 0 1-1.8 1.8h-3.4a1.8 1.8 0 0 1-1.8-1.8v-3.4a1.8 1.8 0 0 1 1.8-1.8z
               M${fx + 2} ${fy + 1}h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z`}
          />
          <rect x={fx + 2} y={fy + 2} width={3} height={3} rx={0.8} fill="#059669" />
        </g>
      ))}
      <rect x={mid - logo / 2} y={mid - logo / 2} width={logo} height={logo} rx={logo * 0.24} fill="#0B2545" />
      <circle cx={mid} cy={mid} r={logo * 0.2} fill="#059669" />
    </svg>
  );
}

function CodeCard({ children, onClick, label }: { children: ReactNode; onClick?: () => void; label?: string }) {
  const body = (
    <div className="relative aspect-square w-[min(15.5rem,68vw)] rounded-[24px] border-[3px] border-brand-500 bg-white p-4 shadow-[0_0_28px_rgba(5,150,105,0.35)]">
      {children}
    </div>
  );
  if (!onClick) return body;
  return (
    <button type="button" onClick={onClick} aria-label={label} className="rounded-pass transition active:scale-[0.98]">
      {body}
    </button>
  );
}

function Status({ icon, title, message, onRetry }: { icon: ReactNode; title: string; message: string; onRetry: () => void }) {
  return (
    <div className="try-pop flex size-full flex-col items-center justify-center text-center">
      {icon}
      <p className="mt-2 text-base font-bold text-ink">{title}</p>
      <p className="mt-1 text-[12.5px] font-medium text-muted">{message}</p>
      <TextButton className="mt-1" onClick={onRetry}>
        Show a new code
      </TextButton>
    </div>
  );
}

function LiveCode({ labels, onShared }: { labels: string[]; onShared: () => void }) {
  const [phase, setPhase] = useState<Phase>("live");
  const [left, setLeft] = useState(LIFETIME);
  const [round, setRound] = useState(0);

  useEffect(() => {
    let remaining = LIFETIME;
    const timer = window.setInterval(() => {
      remaining -= 1;
      setLeft(remaining);
      if (remaining === LIFETIME - REQUEST_AFTER) setPhase((p) => (p === "live" ? "asking" : p));
      if (remaining <= 0) {
        window.clearInterval(timer);
        setPhase((p) => (p === "live" || p === "asking" ? "denied" : p));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [round]);

  useEffect(() => {
    if (phase !== "sending") return;
    const timer = window.setTimeout(() => {
      setPhase("shared");
      onShared();
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [phase, onShared]);

  const again = () => {
    setLeft(LIFETIME);
    setPhase("live");
    setRound((r) => r + 1);
  };

  const waiting = phase === "live" || phase === "asking";

  return (
    <div className="flex flex-col items-center">
      <CodeCard>
        {waiting && <AppQr value="SilenDot website demo. Sample details only." label="Live QR code" className="size-full" />}
        {phase === "sending" && (
          <div className="grid size-full place-items-center">
            <Spinner size={36} />
          </div>
        )}
        {phase === "shared" && (
          <Status
            icon={<CircleCheck className="size-13 text-brand-500" />}
            title="Shared"
            message="Sent through SilenDot, encrypted end to end."
            onRetry={again}
          />
        )}
        {phase === "denied" && (
          <Status
            icon={<Ban className="size-13 text-muted" />}
            title="Nothing shared"
            message="You didn’t share anything."
            onRetry={again}
          />
        )}
        {phase === "wrong" && (
          <Status
            icon={<Ban className="size-13 text-muted" />}
            title="Nothing shared"
            message="That wasn’t the number on their screen."
            onRetry={again}
          />
        )}
      </CodeCard>
      <p className="mt-5 h-4 text-[13px] font-medium text-on-ink-muted" aria-live="polite">
        {waiting ? `Expires in 0:${String(Math.max(left, 0)).padStart(2, "0")}` : phase === "sending" ? "Sending…" : " "}
      </p>
      {phase === "asking" && (
        <Dialog
          title="Ravi wants your details"
          actions={<TextButton onClick={() => setPhase("denied")}>Don’t share</TextButton>}
        >
          <p>To share, tap the number on their screen.</p>
          <div className="my-3 grid grid-cols-3 gap-2">
            {CHOICES.map((number) => (
              <button
                key={number}
                type="button"
                aria-label={`Code ${number}`}
                onClick={() => setPhase(number === MATCH_CODE ? "sending" : "wrong")}
                className="rounded-[14px] py-3 text-3xl font-bold tracking-[4px] text-brand-500 ring-[1.5px] ring-line transition hover:bg-brand-50 active:scale-[0.97]"
              >
                {number}
              </button>
            ))}
          </div>
          <p className="text-ink">They’ll get: {labels.join(", ")}.</p>
        </Dialog>
      )}
    </div>
  );
}

export function QrShareScreen({ preset, keys, business = false }: { preset?: PresetId; keys?: string[]; business?: boolean }) {
  const { details, goHome, emit } = useDemo();
  const all = liveFields(details);
  const choices: Choice[] = business
    ? [{ name: details.bizName, fields: businessQrFields(details) }]
    : keys
      ? [{ name: "Custom", fields: all.filter((f) => keys.includes(f.key)) }]
      : HUB_PRESETS.map((p) => ({ name: p.title, fields: presetFields(p.id, all) })).filter((c) => c.fields.length);
  const [selected, setSelected] = useState<number[]>(() => [Math.max(0, choices.findIndex((c) => c.name.toLowerCase() === preset))]);
  const [revealed, setRevealed] = useState(false);
  const [bright, setBright] = useState(false);

  const order = choices.map((_, i) => i).filter((i) => selected.includes(i));
  const seen = new Set<string>();
  const fields = order.flatMap((i) => choices[i]!.fields).filter((f) => (seen.has(f.key) ? false : (seen.add(f.key), true)));
  const name = order.map((i) => choices[i]!.name).join(" + ");

  const toggle = (i: number) => {
    if (selected.includes(i) && selected.length === 1) return;
    setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
    setRevealed(false);
  };

  return (
    <div className="flex h-full flex-col bg-[#122542]">
      <ShareHeader bright={bright} onToggle={() => setBright((b) => !b)} />
      <div className={`flex min-h-0 flex-1 flex-col px-5 pt-4 pb-4 transition ${bright ? "brightness-125" : ""}`}>
        {choices.length > 1 && (
          <>
            <div role="group" aria-label="What to share" className="flex h-12 gap-1 rounded-[16px] bg-white/6 p-1">
              {choices.map((c, i) => {
                const on = selected.includes(i);
                return (
                  <button
                    key={c.name}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(i)}
                    className={`flex flex-1 items-center justify-center gap-1 rounded-[12px] px-1 text-[12.5px] font-semibold transition-colors duration-200 ${
                      on ? "bg-brand-500 text-white" : "text-on-ink-muted hover:text-white"
                    }`}
                  >
                    {on && <Check className="size-3.75" strokeWidth={3} />}
                    {c.name}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-center text-[11px] font-medium text-on-ink-muted">Tap more than one to share them together</p>
          </>
        )}

        <div className="try-scroll flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto py-6">
          {revealed ? (
            <LiveCode
              key={order.join(",")}
              labels={fields.map((f) => f.label)}
              onShared={() => emit(keys || business ? "custom-shared" : "shared")}
            />
          ) : (
            <div className="flex flex-col items-center">
              <CodeCard onClick={() => setRevealed(true)} label="QR code hidden. Show QR code">
                <AppQr value="https://silendot.com/hidden-preview-code" label="" className="size-full blur-[9px]" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-15 place-items-center rounded-full bg-[#122542] text-white">
                    <EyeOff className="size-7" />
                  </span>
                </span>
              </CodeCard>
              <p className="mt-5 text-[13px] font-medium text-on-ink-muted">Hidden until you’re ready to show it</p>
            </div>
          )}
          {choices.length === 1 && <p className="mt-6 text-center text-[22px] font-bold tracking-[-0.3px] text-white">{name}</p>}
          <ul aria-label="Details in this code" className={`flex flex-wrap justify-center gap-2 ${choices.length === 1 ? "mt-4" : "mt-6"}`}>
            {fields.map((f) => (
              <li key={f.key} className="rounded-[20px] border border-white/12 bg-white/6 px-3.5 py-2 text-[12px] font-semibold text-white">
                {f.chip ?? f.label}
              </li>
            ))}
          </ul>
        </div>

        <ShareButton onClick={revealed ? () => goHome() : () => setRevealed(true)}>{revealed ? "Close" : "Show QR code"}</ShareButton>
      </div>
    </div>
  );
}
