import Heading from "@/components/Heading";
import { GlyphCycle, type GlyphName } from "@/components/Glyph";
import { site } from "@/data/site";

const facts: [string, GlyphName[]][] = [
  ["Clean code.", ["halves", "spark"]],
  ["Fast pages.", ["dots", "ring"]],
  ["Real users.", ["burst", "flower"]],
];

export default function About({ resumeReady }: { resumeReady: boolean }) {
  return (
    <>
      <section id="about" aria-labelledby="about-title" className="on-dark seam bg-ink py-[clamp(5rem,11vw,10rem)] text-paper">
        <div className="shell">
          <Heading id="about-title" glyph="ring">Code that ships</Heading>
          <div className="lead mt-[clamp(2.5rem,5vw,4.5rem)] grid max-w-[60rem] gap-[1.4em] lg:ml-[25%]">
            <p data-words>
              <GlyphCycle names={["spark", "burst"]} /> I&apos;m Tahir, a full stack developer in Islamabad, Pakistan. I build and ship production web applications with Next.js, React, Node.js, Express and MongoDB.
            </p>
            <p data-words>
              Right now I&apos;m at Apex Marketing Agency, delivering client websites end to end: <GlyphCycle names={["dots", "ring"]} /> responsive interfaces, REST APIs, database design, and integrations like the WhatsApp Cloud API and WordPress.
            </p>
            <p data-words>
              <GlyphCycle names={["flower", "pinwheel"]} /> I care about clean, secure code and fast, mobile-first pages. I&apos;m looking for a full stack or backend-leaning role in a team that ships real products.
            </p>
            {resumeReady && <a href={site.resumePath} download className="pill w-fit bg-lime text-ink hover:bg-paper">Download resume</a>}
          </div>
        </div>
      </section>

      <section aria-label="At a glance" className="on-dark seam bg-night py-[clamp(5rem,10vw,9rem)] text-paper">
        <div className="shell">
          <ul className="display text-title uppercase">
            {facts.map(([text, glyphs]) => (
              <li key={text} className="overflow-hidden pt-[0.06em]">
                <span data-rise className="flex items-center gap-[0.3em]">{text} <GlyphCycle names={glyphs} /></span>
              </li>
            ))}
          </ul>
          <p data-words className="lead mt-10 max-w-[52rem] lg:ml-[32%]">
            From an internship at Softwise Solutions to owning projects end to end at Apex: a restaurant destination&apos;s website live in production, an internal finance app, and a real estate and construction management app.
          </p>
        </div>
      </section>
    </>
  );
}
