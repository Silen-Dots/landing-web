export function HeroSteps({
  steps,
  active,
  onPick,
  label,
  duration,
}: {
  steps: string[];
  active: number;
  onPick: (i: number) => void;
  label: string;
  duration?: number;
}) {
  return (
    <ol aria-label={label} className="grid grid-cols-3 gap-3 sm:gap-5">
      {steps.map((text, i) => {
        const on = i === active;
        const done = i < active;
        return (
          <li key={text}>
            <button
              type="button"
              onClick={() => onPick(i)}
              aria-current={on ? "step" : undefined}
              className="group relative flex h-full w-full flex-col items-start pt-4 text-left"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 overflow-hidden rounded-full bg-line">
                {on && duration ? (
                  <span
                    key={`${active}-${duration}`}
                    className="step-progress absolute inset-0 bg-brand-500"
                    style={{ animationDuration: `${duration}ms` }}
                  />
                ) : (
                  <span className={`absolute inset-0 bg-ink transition-opacity duration-500 ${on || done ? "opacity-100" : "opacity-0"}`} />
                )}
              </span>
              <span className={`text-sm font-bold transition-colors ${on ? "text-brand-500" : "text-muted"}`}>Step {i + 1}</span>
              <span
                className={`mt-1 text-sm leading-snug font-semibold transition-colors sm:text-base lg:text-sm ${
                  on ? "text-ink" : "text-muted group-hover:text-ink"
                }`}
              >
                {text}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
