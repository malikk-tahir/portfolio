/**
 * Lays out text pieces along an SVG path with an icon in the gap after each one.
 * SVG text can't hold other elements, so each piece is its own <textPath> and each icon a <g>
 * that is moved to a point on the path and turned to follow the curve.
 */
export function layoutAlongPath({
  path,
  pieces,
  icons,
  gap,
  lift = 0,
}: {
  path: SVGPathElement;
  pieces: SVGTextPathElement[];
  icons: SVGGElement[];
  /** Space between one piece's end and the next piece's start; the icon sits in the middle of it. */
  gap: number | ((textLength: number) => number);
  /** How far above the path to centre the icons, to line them up with the letters rather than the baseline. */
  lift?: number;
}) {
  // Measured at the start of the path, where every piece is guaranteed to be drawn in full.
  pieces.forEach((piece) => piece.setAttribute("startOffset", "0"));
  const widths = pieces.map((piece) => piece.getComputedTextLength());
  const space = typeof gap === "number" ? gap : gap(widths.reduce((a, b) => a + b, 0));
  const total = path.getTotalLength();
  const offsets: number[] = [];
  let length = 0;
  widths.forEach((width) => {
    offsets.push(length);
    length += width + space;
  });

  /** Places everything with the first piece starting `base` units along the path. */
  const place = (base: number) => {
    pieces.forEach((piece, i) => piece.setAttribute("startOffset", String(base + offsets[i])));
    icons.forEach((icon, i) => {
      const at = base + offsets[i] + widths[i] + space / 2;
      if (at < 0 || at > total) {
        icon.style.visibility = "hidden";
        return;
      }
      const a = path.getPointAtLength(at);
      const b = path.getPointAtLength(Math.min(total, at + 1));
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      icon.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${angle}) translate(0 ${-lift})`);
      icon.style.visibility = "visible";
    });
  };

  /** `length` is one full round of every piece and gap. */
  return { place, length };
}
