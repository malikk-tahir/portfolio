"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, MOTION_OK } from "@/lib/gsap";
import { setLenis } from "@/lib/scroll";

/** Lenis drives the page scroll from GSAP's ticker, so ScrollTrigger stays in lock-step. */
export default function SmoothScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
      const raf = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      setLenis(lenis);
      return () => {
        gsap.ticker.remove(raf);
        setLenis(null);
        lenis.destroy();
      };
    });

    // Fonts change line lengths; measure again once they are in.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      mm.revert();
    };
  }, []);

  return null;
}
