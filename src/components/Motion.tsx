"use client";

import { gsap, useGSAP, ScrollTrigger, SplitText, MOTION_OK } from "@/lib/gsap";

const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);

/** Every shared, attribute-driven animation on the page. With reduced motion none of it runs and all content is simply visible. */
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const undo: (() => void)[] = [];
      /** Runs an endless animation only while its element is on screen. */
      const whileVisible = (trigger: Element, animation: gsap.core.Animation) =>
        ScrollTrigger.create({ trigger, start: "top bottom", end: "bottom top", onToggle: (self) => animation.paused(!self.isActive) });

      // Paragraphs brighten word by word as they are read.
      all("[data-words]").forEach((el) => {
        const split = SplitText.create(el, { type: "words", aria: "none", ignore: "[data-glyphs]" });
        gsap.from(split.words, { opacity: 0.18, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: 0.5 } });
      });

      // Headings: letters rise, the rule draws, then a glyph keeps hopping through the letters.
      all("[data-heading]").forEach((el) => {
        const chars = [...el.querySelectorAll<HTMLElement>("[data-char]")];
        const hop = el.querySelector<HTMLElement>("[data-hop]")!;
        let last = -1;
        let running: gsap.core.Timeline | undefined;
        let gone = false;
        const next = () => {
          if (gone) return;
          let i = gsap.utils.random(0, chars.length - 1, 1);
          if (i === last) i = (i + 1) % chars.length;
          last = i;
          const char = chars[i];
          const box = char.getBoundingClientRect();
          const home = el.getBoundingClientRect();
          gsap.set(hop, { x: box.left - home.left + (box.width - hop.offsetWidth) / 2, y: box.top - home.top + (box.height - hop.offsetHeight) / 2 });
          running = gsap
            .timeline({ onComplete: next })
            .to(char, { scale: 0, duration: 0.3, ease: "power2.in" })
            .fromTo(hop, { autoAlpha: 1, scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: 0.5, ease: "back.out(2)" }, 0.2)
            .to(hop, { rotate: 180, duration: 0.9, ease: "power2.inOut" })
            .to(hop, { scale: 0, duration: 0.3, ease: "power2.in" })
            .set(hop, { autoAlpha: 0 })
            .to(char, { scale: 1, duration: 0.45, ease: "back.out(2)" }, "-=0.15")
            .to({}, { duration: 0.8 });
        };
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true }, onComplete: next })
          .from(chars, { yPercent: 90, rotate: 10, autoAlpha: 0, duration: 0.8, ease: "power4.out", stagger: 0.03 })
          .from(el.querySelector("[data-rule]"), { scaleX: 0, duration: 1, ease: "expo.inOut" }, 0.1);
        ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onToggle: (self) => running?.paused(!self.isActive) });
        undo.push(() => {
          gone = true;
          running?.kill();
          gsap.set([...chars, hop], { clearProps: "all" });
        });
      });

      all("[data-rise]").forEach((el) => gsap.from(el, { yPercent: 110, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: el.parentElement, start: "top 92%", once: true } }));
      all("[data-draw]").forEach((el) => gsap.from(el, { scaleX: 0, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 85%", end: "bottom 70%", scrub: 0.5 } }));

      gsap.set("[data-up]", { y: 36, autoAlpha: 0 });
      ScrollTrigger.batch("[data-up]", {
        start: "top 92%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.08 }),
      });

      // Starts offset and settles exactly in place at the end of the page, so the portrait always ends on the floor.
      all("[data-drift]").forEach((el) => {
        gsap.fromTo(el, { yPercent: Math.abs(Number(el.dataset.drift)) * 2 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: "#contact", start: "top 60%", end: "bottom bottom", scrub: 0.6 } });
      });
      all("[data-bubble]").forEach((el) => gsap.from(el, { scale: 0, rotate: 20, duration: 0.8, ease: "back.out(2)", scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none reverse" } }));
      all("[data-spin]").forEach((el) => whileVisible(el, gsap.to(el, { rotate: 360, duration: 50, ease: "none", repeat: -1, paused: true })));

      // Small glyphs spin and swap shape.
      all("[data-glyphs]").forEach((el, n) => {
        const tl = gsap.timeline({ repeat: -1, paused: true, delay: (n % 5) * 0.3 });
        [...el.children].forEach((shape, i) => {
          const at = i * 2.2;
          tl.set(shape, { visibility: "visible" }, at)
            .fromTo(shape, { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: 0.5, ease: "back.out(1.8)", immediateRender: false }, at)
            .to(shape, { rotate: 120, duration: 1.3, ease: "none" }, at + 0.5)
            .to(shape, { scale: 0, duration: 0.35, ease: "power2.in" }, at + 1.8)
            .set(shape, { visibility: "hidden" }, at + 2.18);
        });
        whileVisible(el, tl);
      });

      // Marquees: scrolling pushes them along; a resting mouse pauses them.
      all("[data-marquee]").forEach((el) => {
        const back = "reverse" in el.dataset;
        const loop = gsap.fromTo(el.querySelector("[data-marquee-track]"), { xPercent: back ? -50 : 0 }, { xPercent: back ? 0 : -50, duration: Number(el.dataset.marquee), ease: "none", repeat: -1, paused: true });
        let held = false;
        let visible = false;
        const sync = () => loop.paused(held || !visible);
        ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            visible = self.isActive;
            sync();
          },
          onUpdate: (self) => {
            if (held) return;
            loop.timeScale(1 + Math.min(4, Math.abs(self.getVelocity()) / 600));
            gsap.to(loop, { timeScale: 1, duration: 1.2, ease: "power2.out", overwrite: true });
          },
        });
        const hold = (event: PointerEvent) => {
          held = event.pointerType === "mouse";
          sync();
        };
        const release = () => {
          held = false;
          sync();
        };
        el.addEventListener("pointerenter", hold);
        el.addEventListener("pointerleave", release);
        undo.push(() => {
          el.removeEventListener("pointerenter", hold);
          el.removeEventListener("pointerleave", release);
        });
      });

      // Project rows open and close smoothly; without this they are still plain, working <details>.
      all("[data-project]").forEach((node) => {
        const details = node as HTMLDetailsElement;
        const summary = details.querySelector("summary")!;
        const body = details.querySelector<HTMLElement>("[data-body]")!;
        let closing = false;
        const done = () => ScrollTrigger.refresh();
        const toggle = (event: MouseEvent) => {
          event.preventDefault();
          if (details.open && !closing) {
            closing = true;
            gsap.to(body, {
              height: 0,
              duration: 0.5,
              ease: "power3.inOut",
              overwrite: true,
              onComplete: () => {
                details.open = false;
                closing = false;
                done();
              },
            });
          } else {
            const from = details.open ? body.offsetHeight : 0;
            closing = false;
            details.open = true;
            gsap.fromTo(body, { height: from }, { height: "auto", duration: 0.6, ease: "power3.inOut", overwrite: true, onComplete: done });
          }
        };
        summary.addEventListener("click", toggle);
        undo.push(() => summary.removeEventListener("click", toggle));
      });

      return () => undo.forEach((fn) => fn());
    });
  });

  return null;
}
