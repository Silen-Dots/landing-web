/**
 * The SilenDot mark: barcode bars turning into a QR code, with one emerald
 * dot at the seam. Same geometry as the app (app_brand_mark.dart) and the
 * brand files, in the 1024px icon's pixels.
 */
import { BARS, CELL, HEIGHT, QR, QR_LEFT, WIDTH } from "./brandGeometry";

/** The QR half as one path: a rectangle per horizontal run of filled cells. */
const QR_PATH = QR.flatMap((line, row) =>
  [...line.matchAll(/#+/g)].map(
    (run) => `M${QR_LEFT + run.index * CELL} ${row * CELL}h${run[0].length * CELL}v${CELL}h-${run[0].length * CELL}z`,
  ),
).join("");

export function BrandMark({
  size = 24,
  onDark = false,
  className = "",
}: {
  /** The mark's height in px. */
  size?: number;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={(size * WIDTH) / HEIGHT}
      height={size}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden="true"
      className={className}
    >
      <g className={onDark ? "fill-white" : "fill-ink"}>
        {BARS.map(([x, w]) => (
          <rect key={x} x={x} width={w} height={HEIGHT} rx={6} />
        ))}
        <path d={QR_PATH} />
      </g>
      <circle cx={320} cy={336} r={32} className={onDark ? "fill-mint" : "fill-brand-500"} />
    </svg>
  );
}

/** The app icon: the mark on a navy rounded tile. */
export function BrandIcon({ size = 56, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center bg-ink ${className}`}
      style={{ width: size, height: size, borderRadius: size * 0.225 }}
      aria-hidden="true"
    >
      <BrandMark size={size * 0.6} onDark />
    </span>
  );
}

/** "SilenDot" in Inter Bold, tracked tight, with "Dot" in the accent. */
export function WordmarkText({
  size,
  onDark = false,
  className = "",
}: {
  /** Font size in px; inherits when left out. */
  size?: number;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`font-sans font-bold tracking-[-0.03em] ${onDark ? "text-white" : "text-ink"} ${className}`}
      style={size ? { fontSize: size } : undefined}
    >
      Silen<span className={onDark ? "text-mint" : "text-brand-500"}>Dot</span>
    </span>
  );
}

/**
 * Mark + name, in the brand lockup's proportions: the name is 0.545 of the
 * mark's height, set 0.217 of it away. [tagline] adds "Scan smart, move fast"
 */
export function Wordmark({
  height = 28,
  tagline = false,
  taglineClassName = "",
  onDark = false,
  className = "",
}: {
  height?: number;
  tagline?: boolean;
  taglineClassName?: string;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center ${className}`} style={{ gap: height * 0.217 }}>
      <BrandMark size={height} onDark={onDark} />
      <span className="flex flex-col leading-none">
        <WordmarkText size={height * 0.545} onDark={onDark} className="leading-none" />
        {tagline && (
          <span
            className={`font-normal ${onDark ? "text-tagline-on-ink" : "text-tagline"} ${taglineClassName}`}
            style={{ fontSize: Math.max(12, height * 0.144), marginTop: height * 0.09, marginLeft: height * 0.03 }}
          >
            Scan smart, move fast
          </span>
        )}
      </span>
    </span>
  );
}
