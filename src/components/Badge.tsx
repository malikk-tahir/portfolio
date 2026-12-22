"use client";

import { useEffect, useRef } from "react";
import { PiAsteriskBold } from "react-icons/pi";
import { layoutAlongPath } from "@/lib/pathText";

const pieces = ["Open to new roles", "Islamabad, Pakistan"];
const CIRCLE = 2 * Math.PI * 45;

/** Round badge: words around a circle with an icon in each gap, and an arrow in the middle. Its ring is spun by Hero.tsx. */
export default function Badge({ className }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    let gone = false;
    document.fonts.ready.then(() => {
      if (gone) return;
      const el = svg.current!;
      // The gaps share whatever the words leave of the circle, so the ring always closes evenly.
      layoutAlongPath({
        path: el.querySelector("path")!,
        pieces: [...el.querySelectorAll("textPath")],
        icons: [...el.querySelectorAll<SVGGElement>("[data-icon]")],
        gap: (words) => (CIRCLE - words) / pieces.length,
        lift: 4,
      }).place(0);
    });
    return () => {
      gone = true;
    };
  }, []);

  return (
    <div className={className}>
      <svg ref={svg} viewBox="0 0 120 120" className="size-full" aria-hidden>
        <defs>
          <path id="badge-path" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" />
        </defs>
        <g className="hero-badge-ring">
          <text className="font-body text-[11px] font-bold uppercase" fill="currentColor">
            {pieces.map((piece, i) => (
              <textPath key={piece} href="#badge-path" startOffset={i * (CIRCLE / 2)}>{piece}</textPath>
            ))}
          </text>
          {pieces.map((piece) => (
            <g key={piece} data-icon className="invisible">
              <PiAsteriskBold size={10} x={-5} y={-5} />
            </g>
          ))}
        </g>
        <circle cx="60" cy="60" r="29" />
        <path transform="translate(47 47) scale(.26)" fill="#c7ff3e" d="M22 14H86V78H70V41L25 86L14 75L59 30H22Z" />
      </svg>
    </div>
  );
}
