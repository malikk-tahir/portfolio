"use client";

import { useRef } from "react";
import type { IconType } from "react-icons";
import { PiBracketsCurlyBold, PiDatabaseFill, PiGaugeFill, PiLayoutFill, PiPlugsConnectedFill } from "react-icons/pi";
import { gsap, useGSAP, ScrollTrigger, MOTION_OK } from "@/lib/gsap";
import { layoutAlongPath } from "@/lib/pathText";

const topics: [string, IconType][] = [
  ["Frontend systems", PiLayoutFill],
  ["REST APIs", PiBracketsCurlyBold],
  ["Databases", PiDatabaseFill],
  ["Integrations", PiPlugsConnectedFill],
  ["SEO & speed", PiGaugeFill],
];
// Several identical rounds; the loop slides by exactly one, so the restart lands on the same frame.
const ROUNDS = 4;
const items = Array.from({ length: ROUNDS }, () => topics).flat();
const ICON = 54;

/** Words and icons riding a sine curve. The path is longer than the view, so its ends never show. */
export default function Wave() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      let gone = false;
      let tween: gsap.core.Tween | undefined;
      let visible = false;
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          visible = self.isActive;
          tween?.paused(!visible);
        },
      });

      // Measured only once the real font is in, so the spacing is exact and the loop has no jump.
      document.fonts.ready.then(() => {
        if (gone) return;
        const { place, length } = layoutAlongPath({
          path: el.querySelector("path")!,
          pieces: [...el.querySelectorAll("textPath")],
          icons: [...el.querySelectorAll<SVGGElement>("[data-icon]")],
          gap: ICON + 64,
          lift: 23,
        });
        const round = length / ROUNDS;
        place(0);
        if (!window.matchMedia(MOTION_OK).matches) return;
        const state = { base: 0 };
        tween = gsap.to(state, { base: -round, duration: 34 / 3, ease: "none", repeat: -1, paused: !visible, onUpdate: () => place(state.base) });
      });

      return () => {
        gone = true;
        tween?.kill();
        trigger.kill();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden className="seam overflow-hidden">
      <svg viewBox="0 0 1440 250" className="fade-x relative left-1/2 block w-full min-w-[56rem] -translate-x-1/2">
        <path id="wave-path" fill="none" d="M-60 60C90 60 150 190 300 190S510 60 660 60S870 190 1020 190S1230 60 1380 60S1590 190 1740 190" />
        <text className="font-display text-[68px] font-extrabold uppercase" fill="currentColor" opacity=".5" letterSpacing="-1">
          {items.map(([label], i) => (
            <textPath key={i} href="#wave-path" startOffset={i * 520}>{label}</textPath>
          ))}
        </text>
        {items.map(([, Icon], i) => (
          <g key={i} data-icon className="invisible text-[#7fae12]">
            <Icon size={ICON} x={-ICON / 2} y={-ICON / 2} />
          </g>
        ))}
      </svg>
    </div>
  );
}
