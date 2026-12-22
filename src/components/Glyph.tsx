import { cn } from "@/lib/utils";

export type GlyphName = "burst" | "spark" | "flower" | "pinwheel" | "plus" | "dots" | "globe" | "ring" | "slices" | "atom" | "halves" | "arrow";

const star = (points: number, outer: number, inner: number) =>
  Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI * i) / points - Math.PI / 2;
    return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

const turns = (n: number) => Array.from({ length: n }, (_, i) => (360 / n) * i);

const shapes: Record<GlyphName, React.ReactNode> = {
  burst: <polygon points={star(14, 48, 35)} />,
  spark: <path d="M50 2C54 36 64 46 98 50C64 54 54 64 50 98C46 64 36 54 2 50C36 46 46 36 50 2Z" />,
  flower: turns(6).map((a) => <ellipse key={a} cx="50" cy="26" rx="15" ry="24" transform={`rotate(${a} 50 50)`} />),
  pinwheel: turns(5).map((a) => <path key={a} d="M50 50L38 8L66 14Z" transform={`rotate(${a} 50 50)`} />),
  plus: <path d="M36 4H64V36H96V64H64V96H36V64H4V36H36Z" />,
  dots: [18, 50, 82].flatMap((x) => [18, 50, 82].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="15" />)),
  globe: (
    <g fill="none" stroke="currentColor" strokeWidth="6">
      <circle cx="50" cy="50" r="44" />
      <ellipse cx="50" cy="50" rx="19" ry="44" />
      <path d="M6 50H94M12 28H88M12 72H88" />
    </g>
  ),
  ring: <path fillRule="evenodd" d="M4 4H96V96H4ZM50 20A30 30 0 1 0 50 80A30 30 0 1 0 50 20Z" />,
  slices: turns(4).map((a) => <path key={a} d="M54 46V4A42 42 0 0 1 96 46Z" transform={`rotate(${a} 50 50)`} />),
  atom: (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="6">
        {turns(3).map((a) => <ellipse key={a} cx="50" cy="50" rx="46" ry="17" transform={`rotate(${a / 2} 50 50)`} />)}
      </g>
      <circle cx="50" cy="50" r="9" />
    </>
  ),
  halves: [4, 35, 66].map((x) => <path key={x} d={`M${x} 10A40 40 0 0 1 ${x} 90Z`} />),
  arrow: <path d="M22 14H86V78H70V41L25 86L14 75L59 30H22Z" />,
};

export default function Glyph({ name, className, ...rest }: { name: GlyphName } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden className={cn("size-[0.8em] shrink-0", className)} {...rest}>
      {shapes[name]}
    </svg>
  );
}

/** Spins and swaps between shapes (animated by Motion.tsx). */
export function GlyphCycle({ names, className }: { names: GlyphName[]; className?: string }) {
  return (
    <span data-glyphs aria-hidden className={cn("glyph-cycle text-lime", className)}>
      {names.map((name) => <Glyph key={name} name={name} />)}
    </span>
  );
}
