const INK = "#0b2545";
const MUTED = "#5b6b80";
const ON_INK_MUTED = "#a8b6c8";

const W = 1200;
const PAD = 80;
const QR = 820;

const loadSvg = (svg: SVGSVGElement) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("The QR code could not be drawn."));
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
  });

/** Breaks text into lines that fit, for names and the field list. */
const wrap = (ctx: CanvasRenderingContext2D, text: string, width: number) => {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > width && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
};

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "shop";

/**
 * Draws the counter card on a canvas at print size and saves it as a PNG.
 * Canvas rather than a screenshot library: the card is simple, and this
 * keeps the page free of an extra dependency.
 */
export async function downloadPoster(
  svg: SVGSVGElement,
  business: string,
  asked: { key: string; title: string; required: string[]; optional: string[] }[],
) {
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser cannot make images.");

  // Measure first, so the card is exactly as tall as what it holds.
  const nameFont = `700 76px "Space Grotesk", Inter, sans-serif`;
  const listFont = `500 36px Inter, sans-serif`;
  ctx.font = nameFont;
  const nameLines = wrap(ctx, business.trim(), W - PAD * 2).slice(0, 2);
  ctx.font = listFont;
  const withTitles = asked.some((s) => s.key === "business");
  const listLines = asked.flatMap((s) => [
    ...(withTitles ? [s.title.toUpperCase()] : []),
    ...(s.required.length ? wrap(ctx, s.required.join(", "), W - PAD * 3) : []),
    ...(s.optional.length ? wrap(ctx, `Optional: ${s.optional.join(", ")}`, W - PAD * 3) : []),
  ]);
  const cardTop = PAD + 64 + nameLines.length * 88 + 50;
  const H = cardTop + 60 + QR + 80 + listLines.length * 52 + 90;
  canvas.width = W;
  canvas.height = H;

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(0, 0, W, H, 72);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = nameFont;
  let y = PAD + 64;
  for (const line of nameLines) {
    ctx.fillText(line, PAD, y);
    y += 88;
  }
  ctx.fillStyle = ON_INK_MUTED;
  ctx.font = `500 38px Inter, sans-serif`;
  ctx.fillText("Scan with the SilenDot app to share your details", PAD, y);

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(24, cardTop, W - 48, H - cardTop - 24, 56);
  ctx.fill();

  const qr = await loadSvg(svg);
  ctx.drawImage(qr, (W - QR) / 2, cardTop + 60, QR, QR);

  ctx.textAlign = "center";
  ctx.fillStyle = INK;
  ctx.font = `700 40px Inter, sans-serif`;
  let ty = cardTop + 60 + QR + 80;
  ctx.fillText("You’ll be asked for", W / 2, ty);
  ctx.fillStyle = MUTED;
  ctx.font = listFont;
  const titles = new Set(withTitles ? asked.map((s) => s.title.toUpperCase()) : []);
  for (const line of listLines) {
    ty += 52;
    const isTitle = titles.has(line);
    ctx.fillStyle = isTitle ? INK : MUTED;
    ctx.font = isTitle ? `700 30px Inter, sans-serif` : listFont;
    ctx.fillText(line, W / 2, ty);
  }

  const link = document.createElement("a");
  link.download = `silendot-counter-${slug(business)}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
