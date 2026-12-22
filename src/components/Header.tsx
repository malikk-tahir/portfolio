"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { getLenis, scrollToTarget } from "@/lib/scroll";
import SectionLink from "@/components/SectionLink";
import Glyph from "@/components/Glyph";
import { navLinks, site } from "@/data/site";

/** The site's mark: the hero's lime star in a black disc. It turns when hovered. */
function Wordmark() {
  return (
    <span aria-hidden className="group/mark grid size-12 place-items-center rounded-full bg-ink text-lime">
      <Glyph name="burst" className="size-7 transition-transform duration-700 ease-out group-hover/mark:rotate-90" />
    </span>
  );
}

export default function Header({ resumeReady }: { resumeReady: boolean }) {
  const menu = useRef<HTMLDialogElement>(null);
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const onScroll = () => setFloating(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const open = () => {
    const dialog = menu.current!;
    dialog.showModal();
    getLenis()?.stop();
    if (!window.matchMedia(MOTION_OK).matches) return;
    gsap.killTweensOf([dialog, ...dialog.querySelectorAll("[data-item]")]);
    gsap.fromTo(dialog, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power4.inOut" });
    gsap.fromTo(dialog.querySelectorAll("[data-item]"), { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: "power4.out", stagger: 0.06, delay: 0.3 });
  };

  const close = (then?: string) => {
    const dialog = menu.current!;
    const finish = () => {
      dialog.close();
      getLenis()?.start();
      if (then) scrollToTarget(then);
    };
    if (!window.matchMedia(MOTION_OK).matches) return finish();
    gsap.to(dialog, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.5, ease: "power4.inOut", onComplete: finish });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2 pt-2 text-ink">
      <div
        className={`mx-auto flex items-center justify-between gap-4 rounded-full border transition-[max-width,padding,background-color,border-color,box-shadow] duration-500 ease-out ${
          floating ? "max-w-[74rem] border-line bg-paper/90 px-3 py-2 shadow-[0_12px_30px_-14px_rgb(0_0_0/0.45)] backdrop-blur-md sm:px-4" : "max-w-[96rem] border-transparent px-3 py-3 sm:px-8"
        }`}
      >
        <SectionLink to="top" aria-label={`${site.name}, back to top`}><Wordmark /></SectionLink>
        <div className="flex items-center gap-2 sm:gap-3">
          <SectionLink to="contact" className="pill bg-lime hover:bg-ink hover:text-lime">Let&apos;s talk</SectionLink>
          <button type="button" onClick={open} aria-haspopup="dialog" className="group grid size-12 place-items-center" aria-label="Open menu">
            <span className="grid gap-[7px]" aria-hidden>
              <span className="h-[3px] w-8 bg-current" />
              <span className="ml-auto h-[3px] w-5 bg-current transition-[width] duration-300 group-hover:w-8" />
            </span>
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        data-lenis-prevent
        onCancel={(event) => { event.preventDefault(); close(); }}
        className="menu overflow-y-auto bg-lime text-ink"
      >
        <div className="shell flex min-h-dvh flex-col pb-8 pt-5">
          <div className="flex items-center justify-between">
            <Wordmark />
            <button type="button" onClick={() => close()} className="pill bg-ink text-paper hover:bg-paper hover:text-ink">Close <Glyph name="plus" className="size-3 rotate-45" /></button>
          </div>
          <nav aria-label="Main" className="my-auto py-8">
            <ul>
              {navLinks.map((link) => (
                <li key={link.id} className="overflow-hidden border-b border-ink/20">
                  <a data-item href={`#${link.id}`} onClick={(event) => { event.preventDefault(); close(link.id); }} className="display group flex items-center justify-between py-[0.16em] text-[clamp(2.4rem,min(9vw,11svh),6rem)] uppercase">
                    <span className="transition-transform duration-500 ease-out group-hover:translate-x-4">{link.label}</span>
                    <Glyph name="arrow" className="size-[0.5em] transition-transform duration-500 ease-out group-hover:rotate-45" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-bold">
            <a href={`mailto:${site.email}`} className="break-all underline underline-offset-4">{site.email}</a>
            {resumeReady && <a href={site.resumePath} download className="underline underline-offset-4">Download resume</a>}
            <span>{site.location}</span>
          </div>
        </div>
      </dialog>
    </header>
  );
}
