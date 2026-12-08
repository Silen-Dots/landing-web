import type { CSSProperties } from "react";

const barsFor = (text: string) => {
  const widths: number[] = [2, 1, 1, 2];
  for (const [i, ch] of [...text].entries()) {
    const code = ch.charCodeAt(0) * 7 + i * 13;
    for (let shift = 0; shift < 6; shift++) widths.push(((code >> shift) % 3) + 1);
  }
  return [...widths, 2, 1, 3];
};

const layout = (widths: number[]) => {
  const starts = widths.map((_, i) => widths.slice(0, i).reduce((sum, w) => sum + w, 0));
  const total = widths.reduce((sum, w) => sum + w, 0);
  return { total, bars: widths.map((w, i) => ({ x: starts[i]!, w })).filter((_, i) => i % 2 === 0) };
};

export function Barcode({
  text,
  className = "h-14",
  animated = false,
}: {
  text: string;
  className?: string;
  animated?: boolean;
}) {
  const { total, bars } = layout(barsFor(text));
  return (
    <svg viewBox={`0 0 ${total} 40`} preserveAspectRatio="none" className={`w-full ${className}`} aria-hidden="true">
      {bars.map((bar, i) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={0}
          width={bar.w}
          height={40}
          fill="#000"
          className={animated ? "bar-grow" : undefined}
          style={animated ? ({ "--b": i } as CSSProperties) : undefined}
        />
      ))}
    </svg>
  );
}

export function BarcodeList({
  items,
  scanning = false,
}: {
  items: { label: string; value: string }[];
  scanning?: boolean;
}) {
  return (
    <ol className="flex flex-col gap-5" aria-label="Barcodes, one per detail">
      {items.map((item, i) => (
        <li key={item.label}>
          <p className="mb-2 text-sm font-semibold text-muted">
            {i + 1}. {item.label}
          </p>
          {scanning ? (
            <div className="relative" style={{ "--i": i } as CSSProperties}>
              <Barcode text={item.value} />
              <span aria-hidden="true" className="scan-beep pointer-events-none absolute -inset-2 rounded-xl" />
              <span aria-hidden="true" className="scan-laser" />
            </div>
          ) : (
            <Barcode text={item.value} />
          )}
        </li>
      ))}
    </ol>
  );
}
