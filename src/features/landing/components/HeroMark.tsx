import { BARS, CELL, HEIGHT, QR, QR_LEFT, WIDTH } from "@/shared/components/brandGeometry";

/** The QR half as individual cells, ordered top-left to bottom-right so they fill in like a scan. */
const CELLS = QR.flatMap((line, row) =>
  [...line].flatMap((c, col) => (c === "#" ? [{ x: QR_LEFT + col * CELL, y: row * CELL, order: row + col }] : [])),
);

/**
 * The SilenDot mark, telling its own story once on load: the bars move like a
 * voice being spoken, settle into the barcode, the dot lands, and the QR code
 * fills in. "Scan, not say", without a word. Decorative.
 *
 * Timings live in index.css (`.say-bar`, `.say-dot`, `.say-cell`), so reduced
 * motion can switch them all off in one place.
 */
export function HeroMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true" className={className}>
      <g className="fill-white">
        {BARS.map(([x, w], i) => (
          <rect
            key={x}
            x={x}
            width={w}
            height={HEIGHT}
            rx={6}
            className="say-bar"
            style={{ animationDelay: `${i * 70}ms` }}
          />
        ))}
        {CELLS.map((cell) => (
          <rect
            key={`${cell.x}-${cell.y}`}
            x={cell.x}
            y={cell.y}
            width={CELL}
            height={CELL}
            className="say-cell"
            style={{ animationDelay: `${1500 + cell.order * 28}ms` }}
          />
        ))}
      </g>
      <circle cx={320} cy={336} r={32} className="say-dot fill-mint" />
    </svg>
  );
}
