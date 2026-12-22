import { existsSync } from "node:fs";
import path from "node:path";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import Skills from "@/components/Skills";
import SmoothScroll from "@/components/SmoothScroll";
import Statement from "@/components/Statement";
import Wave from "@/components/Wave";
import Work from "@/components/Work";
import { site } from "@/data/site";

export default function Home() {
  const resumeReady = existsSync(path.join(process.cwd(), "public", site.resumePath));

  return (
    <>
      <a href="#main" className="sr-only rounded-full bg-ink px-5 py-3 text-lime focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110]">
        Skip to content
      </a>
      <Header resumeReady={resumeReady} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Wave />
        <Statement />
        <About resumeReady={resumeReady} />
        <Experience />
        <Skills />
        <Work />
      </main>
      <Contact resumeReady={resumeReady} />
      <Motion />
      <SmoothScroll />
    </>
  );
}
