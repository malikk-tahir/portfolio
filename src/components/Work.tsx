import Image from "next/image";
import Glyph from "@/components/Glyph";
import Heading from "@/components/Heading";
import Marquee from "@/components/Marquee";
import { projects } from "@/data/projects";

type Tile = { title: string; note: string; src: string; phone?: boolean };

/** Real screenshots, desktop and phone mixed so the strip has rhythm. */
const tiles: Tile[] = [
  { title: "Water Walk", note: "Home page", src: "water-walk-home" },
  { title: "Apex Ledger", note: "Dashboard", src: "apex-dashboard" },
  { title: "Water Walk", note: "Rizq on mobile", src: "water-walk-rizq-mobile", phone: true },
  { title: "Water Walk", note: "Dunes brand page", src: "water-walk-dunes" },
  { title: "Awan Estate Ledger", note: "Dashboard", src: "awan-dashboard" },
  { title: "Water Walk", note: "Bruzzos on mobile", src: "water-walk-bruzzos-mobile", phone: true },
  { title: "Water Walk", note: "Fish Grills brand page", src: "water-walk-fish-grills" },
  { title: "Apex Ledger", note: "Sign in", src: "apex-login" },
  { title: "Water Walk", note: "Home on mobile", src: "water-walk-mobile", phone: true },
  { title: "Water Walk", note: "Bruzzos brand page", src: "water-walk-bruzzos" },
  { title: "Water Walk", note: "Fish Grills on mobile", src: "water-walk-fish-grills-mobile", phone: true },
  { title: "Water Walk", note: "Rizq brand page", src: "water-walk-rizq" },
  { title: "Water Walk", note: "Dunes on mobile", src: "water-walk-dunes-mobile", phone: true },
];

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-[clamp(5rem,10vw,9rem)]">
      <div className="shell"><Heading id="work-title" glyph="flower">My work</Heading></div>

      <Marquee label="Project previews" seconds={130} className="fade-x mt-[clamp(2.5rem,5vw,4.5rem)]">
        {tiles.map((tile) => (
          <figure key={tile.src} className={`relative mr-3 h-[clamp(15rem,40vw,34rem)] shrink-0 overflow-hidden rounded-3xl bg-ink sm:mr-5 ${tile.phone ? "aspect-[1/2]" : "aspect-[16/9]"}`}>
            <Image
              src={`/projects/${tile.src}.webp`}
              alt={`${tile.title}, ${tile.note.toLowerCase()}`}
              fill
              sizes={tile.phone ? "(min-width: 1024px) 18vw, 36vw" : "(min-width: 1024px) 62vw, 90vw"}
              className="object-cover object-top"
            />
            <figcaption className="absolute bottom-3 left-3 rounded-2xl bg-paper px-4 py-1.5 text-sm font-bold sm:bottom-5 sm:left-5">
              {tile.title} <span className="font-medium text-mute">{tile.note}</span>
            </figcaption>
          </figure>
        ))}
      </Marquee>

      <div className="shell mt-[clamp(3rem,6vw,5rem)]">
        <div className="border-t border-ink">
          {projects.map((project, i) => (
            <details key={project.slug} data-project open={i === 0} className="group border-b border-line">
              <summary className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 sm:py-8 lg:grid-cols-[5fr_5fr_4rem_2.5rem]">
                <h3 className="display flex items-start gap-2 text-[clamp(1.9rem,4vw,3.6rem)] leading-none transition-transform duration-500 ease-out group-hover:translate-x-2">
                  {project.name}
                  {project.live && <span className="mt-1 size-3 shrink-0 rounded-full border border-ink/30 bg-lime"><span className="sr-only">Live in production</span></span>}
                </h3>
                <span className="text-mute max-lg:row-start-2">{project.kind}</span>
                <span className="text-mute max-lg:hidden">{project.year}</span>
                <span className="grid size-10 place-items-center rounded-full bg-lime transition-transform duration-500 ease-out group-open:rotate-[135deg] max-lg:col-start-2 max-lg:row-span-2 max-lg:row-start-1">
                  <Glyph name="arrow" className="size-3.5" />
                </span>
              </summary>
              <div data-body className="overflow-hidden">
                <div className="grid gap-8 pb-10 pt-2 lg:grid-cols-12 lg:pb-14">
                  <div className="lg:col-span-5">
                    <p className="max-w-[34rem] text-lg leading-relaxed">{project.summary}</p>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="pill mt-6 bg-ink text-paper hover:bg-lime hover:text-ink">
                        Visit live site <Glyph name="arrow" className="size-2.5" />
                      </a>
                    )}
                  </div>
                  <div className="lg:col-span-7">
                    <ul className="grid gap-3.5">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex gap-4 leading-relaxed"><Glyph name="spark" className="mt-[0.45em] size-3.5" />{item}</li>
                      ))}
                    </ul>
                    <ul aria-label="Built with" className="mt-7 flex flex-wrap gap-2">
                      {project.stack.map((item) => <li key={item} className="rounded-full border border-ink/25 px-3.5 py-1 text-sm font-bold">{item}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>
        <p className="mt-5 flex items-center gap-2 text-mute"><span className="size-2.5 rounded-full border border-ink/30 bg-lime" aria-hidden /> Live in production</p>
      </div>
    </section>
  );
}
