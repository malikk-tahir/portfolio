"use client";

import { useRef, useState } from "react";
import { SiCpanel, SiExpress, SiFramer, SiGit, SiGsap, SiJavascript, SiMongodb, SiNextdotjs, SiNodedotjs, SiPostman, SiReact, SiRedux, SiRender, SiShadcnui, SiTailwindcss, SiTypescript, SiVercel, SiWhatsapp, SiWordpress } from "react-icons/si";
import type { IconType } from "react-icons";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import Glyph from "@/components/Glyph";
import Heading from "@/components/Heading";
import Marquee from "@/components/Marquee";
import { capabilities } from "@/data/skills";

const logos: [IconType, string][] = [
  [SiReact, "react"], [SiNextdotjs, "next.js"], [SiTypescript, "typescript"], [SiJavascript, "javascript"], [SiTailwindcss, "tailwind css"],
  [SiRedux, "redux"], [SiShadcnui, "shadcn ui"], [SiFramer, "framer motion"], [SiGsap, "gsap"], [SiNodedotjs, "node.js"], [SiExpress, "express"],
  [SiMongodb, "mongodb"], [SiWhatsapp, "whatsapp api"], [SiWordpress, "wordpress"], [SiGit, "git"], [SiPostman, "postman"],
  [SiVercel, "vercel"], [SiRender, "render"], [SiCpanel, "cpanel"],
];

const moves: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

export default function Skills() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      if (!window.matchMedia(MOTION_OK).matches) return;
      const panel = root.current!.querySelector(`#cap-${capabilities[active].id}`)!;
      gsap.from(panel.querySelectorAll("[data-in]"), { y: 26, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.05 });
      gsap.from(panel.querySelectorAll("[data-chip]"), { scale: 0.6, opacity: 0, duration: 0.45, ease: "back.out(1.8)", stagger: 0.03, delay: 0.15 });
      gsap.fromTo(panel.querySelector("[data-big]"), { rotate: -90, scale: 0.5 }, { rotate: 0, scale: 1, duration: 1.1, ease: "expo.out" });
    },
    { scope: root, dependencies: [active], revertOnUpdate: true },
  );

  const onKeyDown = (event: React.KeyboardEvent) => {
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    const next = (active + move + capabilities.length) % capabilities.length;
    setActive(next);
    document.getElementById(`tab-${capabilities[next].id}`)?.focus();
  };

  return (
    <section ref={root} id="skills" aria-labelledby="skills-title" className="seam pt-[clamp(5rem,10vw,9rem)]">
      <div className="shell">
        <Heading id="skills-title" glyph="pinwheel">What I build</Heading>
        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-3 lg:grid-cols-2">
          <div role="tablist" aria-label="Skill areas" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-3">
            {capabilities.map((item, i) => (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls={`cap-${item.id}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className="group flex min-h-32 flex-col justify-between rounded-2xl border border-line bg-card p-4 text-left transition-colors duration-300 hover:border-ink aria-selected:border-lime aria-selected:bg-lime sm:min-h-44 sm:p-6"
              >
                <Glyph name={item.glyph} className="size-9 transition-transform duration-700 ease-out group-hover:rotate-180 group-aria-selected:rotate-90 sm:size-12" />
                <span className="display text-[clamp(1.05rem,1.8vw,1.6rem)] uppercase leading-none tracking-[-0.02em]">{item.title}</span>
              </button>
            ))}
          </div>

          {/* All panels share one cell, so the block keeps its height while they swap. */}
          <div className="on-dark grid rounded-3xl bg-ink text-paper">
            {capabilities.map((item, i) => (
              <div key={item.id} id={`cap-${item.id}`} role="tabpanel" aria-labelledby={`tab-${item.id}`} className={`relative col-start-1 row-start-1 flex flex-col overflow-hidden rounded-3xl p-6 sm:p-10 ${i === active ? "" : "invisible"}`}>
                <Glyph data-big="" name={item.glyph} className="absolute -right-10 -top-10 size-44 text-lime sm:-right-14 sm:-top-14 sm:size-64" />
                <h3 data-in className="display mt-28 max-w-[70%] text-[clamp(2rem,4vw,3.6rem)] uppercase sm:mt-32">{item.title}</h3>
                <p data-in className="mt-4 max-w-[34rem] text-lg leading-relaxed text-paper/80">{item.summary}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                  {item.skills.map((skill) => (
                    <li key={skill} data-chip className="rounded-full border border-line-dark px-4 py-1.5 font-bold">{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-[clamp(4rem,8vw,7rem)] bg-lime py-7">
        <Marquee label="Technologies I use" seconds={50}>
          {logos.map(([Icon, name]) => (
            <span key={name} className="display flex items-center gap-3 whitespace-nowrap text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight">
              <Icon aria-hidden className="size-[0.95em]" /> {name} <Glyph name="spark" className="mx-7 size-3.5" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
