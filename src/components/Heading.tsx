import { cn } from "@/lib/utils";
import Glyph, { type GlyphName } from "@/components/Glyph";

/** Uppercase section title on a lime rule. A glyph hops through its letters (animated by Motion.tsx). */
export default function Heading({ id, children, glyph = "spark", className }: { id: string; children: string; glyph?: GlyphName; className?: string }) {
  return (
    <h2 id={id} data-heading className={cn("display relative w-fit text-title uppercase", className)}>
      <span className="sr-only">{children}</span>
      <span aria-hidden className="block pb-[0.14em]">
        {children.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((char, c) => <span key={c} data-char className="inline-block">{char}</span>)}
            </span>
          </span>
        ))}
      </span>
      <span data-hop aria-hidden className="pointer-events-none invisible absolute left-0 top-0 text-lime"><Glyph name={glyph} className="size-[0.72em]" /></span>
      <span data-rule aria-hidden className="absolute inset-x-0 bottom-0 h-[0.07em] origin-left bg-lime" />
    </h2>
  );
}
