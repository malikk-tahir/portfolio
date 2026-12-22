"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import Glyph, { type GlyphName } from "@/components/Glyph";
import PixelArt from "@/components/PixelArt";

type Piece = string | { glyph: GlyphName } | { hl: string };
const lines: Piece[][] = [
  ["I", "design", { glyph: "burst" }, "the", { hl: "screen," }],
  ["wire", "up", "the", { hl: "server," }],
  [{ glyph: "spark" }, "model", "the", { hl: "data" }, "and"],
  ["ship", { glyph: "slices" }, "the", "whole", { hl: "thing." }],
];

const objects = [
  { name: "code", place: "left-[6%] w-[clamp(5rem,12vw,11rem)]" },
  { name: "cursor", place: "right-[8%] w-[clamp(3.5rem,8vw,7.5rem)]" },
  { name: "database", place: "left-[14%] w-[clamp(4rem,9vw,8rem)]" },
  { name: "heart", place: "right-[16%] w-[clamp(4rem,9vw,8rem)]" },
] as const;

const dark = { "--bg": "#10110f", "--fg": "#f2f0e8", "--hl": "#c7ff3e" };
const lime = { "--bg": "#c7ff3e", "--fg": "#10110f", "--hl": "#10110f" };

/** Pinned: the sentence lands word by word while the room flips from black to lime and back. */
export default function Statement() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = root.current!;
        const text = el.querySelector<HTMLElement>("[data-sentence]")!;
        const pieces = gsap.utils.toArray<HTMLElement>("[data-piece]");
        const end = pieces.length + 1.2;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: () => `+=${innerHeight * 3.2}`, pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true },
        });

        // Each word starts big in the middle of the stage, then takes its seat in the line.
        pieces.forEach((piece, i) => {
          tl.fromTo(
            piece,
            {
              autoAlpha: 0,
              scale: 2.4,
              x: () => el.offsetWidth / 2 - piece.offsetLeft - piece.offsetWidth / 2,
              y: () => el.offsetHeight / 2 - text.offsetTop - piece.offsetTop - piece.offsetHeight / 2,
            },
            { autoAlpha: 1, scale: 1, x: 0, y: 0, duration: 1.7, ease: "power3.inOut" },
            i,
          );
        });

        tl.fromTo(el, dark, { ...lime, duration: 0.5, ease: "none" }, 3.4);
        tl.fromTo(el, lime, { ...dark, duration: 0.5, ease: "none", immediateRender: false }, end);

        gsap.utils.toArray<HTMLElement>("[data-object]").forEach((object, i, all) => {
          const at = Math.max(0, (end / all.length) * i - end * 0.2);
          tl.fromTo(object, { y: () => innerHeight * 0.7, rotate: i % 2 ? 40 : -40 }, { y: () => -innerHeight * 0.95, rotate: i % 2 ? -25 : 25, duration: end * 0.6, ease: "none" }, at);
        });
        tl.to({}, { duration: 2 });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-label="How I work"
      className="relative flex min-h-[70svh] flex-col justify-center overflow-hidden motion-safe:h-svh"
      style={{ ...dark, background: "var(--bg)", color: "var(--fg)" } as React.CSSProperties}
    >
      {objects.map(({ name, place }) => (
        <div key={name} data-object aria-hidden className={`absolute top-1/2 motion-reduce:hidden ${place}`}>
          <PixelArt name={name} flat={name === "code"} className="w-full" />
        </div>
      ))}
      <div data-sentence className="display relative px-5 text-center text-[clamp(2.5rem,min(7.4vw,14svh),7.5rem)] uppercase leading-[0.98] max-sm:text-balance max-sm:text-[clamp(2.6rem,12.5vw,4rem)]">
        <p className="sr-only">I design the screen, wire up the server, model the data and ship the whole thing.</p>
        {lines.map((line, l) => (
          <span key={l} aria-hidden className="sm:block">
            {line.map((piece, p) => (
              <span key={p}>
                <span data-piece className="inline-block will-change-transform" style={typeof piece === "string" ? undefined : { color: "var(--hl)" }}>
                  {typeof piece === "string" ? piece : "hl" in piece ? piece.hl : <Glyph name={piece.glyph} className="size-[0.66em]" />}
                </span>{" "}
              </span>
            ))}
          </span>
        ))}
      </div>
    </section>
  );
}
