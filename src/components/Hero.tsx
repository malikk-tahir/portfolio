"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import Badge from "@/components/Badge";
import Glyph, { GlyphCycle } from "@/components/Glyph";
import SectionLink from "@/components/SectionLink";
import { site } from "@/data/site";

const words = ["developer.", "builder.", "teammate."];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.set(".hero-intro", { visibility: "visible" });
        gsap
          .timeline({ defaults: { ease: "power4.out", duration: 1.1 } })
          .from(".hero-line", { yPercent: 115, rotate: 4, stagger: 0.1 }, 0.1)
          .from(".hero-disc", { scale: 0, rotate: -120, duration: 1.5, ease: "expo.out" }, 0.1)
          .from(".hero-person", { yPercent: 40, autoAlpha: 0, duration: 1.4, ease: "expo.out" }, 0.3)
          .from(".hero-fade", { y: 30, autoAlpha: 0, stagger: 0.08 }, 0.6)
          .from(".hero-badge", { scale: 0, rotate: 90, duration: 1, ease: "back.out(1.6)" }, 1);

        // The last word rolls over like a departure board.
        const items = gsap.utils.toArray<HTMLElement>(".hero-word");
        gsap.set(items.slice(1), { yPercent: 110, visibility: "visible" });
        // The slot is as wide as its current word (in em, so it survives resizing), which keeps the line centred on phones.
        const slot = items[0].parentElement!;
        const width = (item: HTMLElement) => `${item.offsetWidth / parseFloat(getComputedStyle(item).fontSize) + 0.02}em`;
        const widths = items.map(width);
        gsap.set(slot, { width: widths[0] });
        const roll = gsap.timeline({ repeat: -1, delay: 2.6 });
        items.forEach((item, i) => {
          const next = items[(i + 1) % items.length];
          roll
            .to(item, { yPercent: -110, duration: 0.7, ease: "power3.inOut" }, i * 2.6)
            .fromTo(next, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: "power3.inOut", immediateRender: false }, i * 2.6)
            .to(slot, { width: widths[(i + 1) % items.length], duration: 0.7, ease: "power3.inOut" }, i * 2.6);
        });
        roll.to({}, { duration: 1.9 });

        gsap.to(".hero-disc-spin", { rotate: 360, duration: 60, ease: "none", repeat: -1 });
        gsap.to(".hero-badge-ring", { rotate: 360, svgOrigin: "60 60", duration: 18, ease: "none", repeat: -1 });

        // Leaving the hero, the layers part at different speeds.
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
          .to(".hero-person-drift", { yPercent: 10, ease: "none" }, 0)
          .to(".hero-disc-drift", { yPercent: -18, ease: "none" }, 0)
          .to(".hero-copy", { yPercent: -10, ease: "none" }, 0);
      });
    },
    { scope: root },
  );

  const line = "hero-line flex items-center justify-center gap-[0.22em] lg:justify-start";

  return (
    <section ref={root} id="top" aria-labelledby="name" className="relative overflow-hidden pt-24 lg:min-h-[max(100svh,36rem)] lg:pt-0">
      <div aria-hidden className="pointer-events-none absolute inset-x-[clamp(0.4rem,1.6vw,1.5rem)] inset-y-0 border-x border-line" />
      <div className="shell relative lg:flex lg:min-h-[max(100svh,36rem)] lg:items-center">
        <div className="hero-copy hero-intro relative z-10 text-center lg:pb-8 lg:pt-28 lg:text-left">
          <h1 id="name" className="hero-fade flex flex-wrap justify-center gap-x-3 text-lg lg:justify-start">
            <span className="font-black">{site.name}</span> <span className="text-mute">{site.role}</span>
          </h1>

          <div className="display mt-6 text-hero uppercase lg:mt-[4.5svh]">
            <p className="sr-only">Front end. Back end. One developer.</p>
            <div aria-hidden>
              <div className="overflow-hidden pt-[0.06em]">
                <div className={line}>Front end. <GlyphCycle names={["ring", "slices", "dots"]} /></div>
              </div>
              <div className="overflow-hidden pt-[0.06em]">
                <div className={`${line} lg:pl-[1.4em]`}>Back end. <GlyphCycle names={["burst", "pinwheel", "atom"]} /></div>
              </div>
              <div className="overflow-hidden pt-[0.06em]">
                <div className={line}>
                  One
                  <span className="grid grid-cols-[max-content] overflow-hidden text-left">
                    {words.map((word, i) => (
                      <span key={word} className={`hero-word justify-self-start whitespace-nowrap col-start-1 row-start-1 ${i ? "invisible" : ""}`}>{word}</span>
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="hero-fade mx-auto mt-6 max-w-[34rem] text-lg leading-relaxed lg:mx-0 lg:mt-[4.5svh] lg:max-w-[30rem] lg:text-xl">
            I build and ship web apps <GlyphCycle names={["plus", "spark"]} /> from the first screen to the database, with Next.js, Node.js and MongoDB.
          </p>
          <div className="hero-fade mt-7 flex flex-wrap justify-center gap-2.5 lg:justify-start">
            <SectionLink to="work" className="pill group bg-ink text-paper hover:bg-lime hover:text-ink">
              See my work <Glyph name="arrow" className="size-2.5 transition-transform duration-300 group-hover:rotate-45" />
            </SectionLink>
            <SectionLink to="contact" className="pill border border-ink/25 hover:border-ink hover:bg-ink hover:text-paper">Tell me about your team</SectionLink>
          </div>
        </div>

        <div className="hero-intro pointer-events-none relative mx-auto mt-8 h-[clamp(24rem,112vw,36rem)] w-full max-w-[34rem] lg:absolute lg:bottom-0 lg:right-[2vw] lg:mt-0 lg:h-[min(84svh,50rem)] lg:w-[min(44vw,54svh,32rem)]">
          <div className="hero-disc-drift absolute inset-x-[-4%] top-[4%] aspect-square lg:inset-x-[-9%]">
            <div className="hero-disc size-full"><Glyph name="burst" className="hero-disc-spin size-full text-lime" /></div>
          </div>
          <div className="hero-person-drift absolute inset-0">
            <div className="hero-person absolute inset-0">
              <Image src="/tahir.webp" alt="Tahir Ikhlaq standing with arms crossed, wearing a black t-shirt" fill preload sizes="(min-width: 1024px) 40vw, 90vw" className="object-contain object-bottom" />
            </div>
          </div>
          <Badge className="hero-badge absolute bottom-6 right-1 size-28 rounded-full bg-paper lg:bottom-8 lg:right-[-3%] lg:size-32" />
        </div>
      </div>
    </section>
  );
}
