import Glyph from "@/components/Glyph";
import Heading from "@/components/Heading";
import { education, experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="seam py-[clamp(5rem,10vw,9rem)]">
      <div className="shell">
        <Heading id="experience-title" glyph="plus">Experience</Heading>
        <ol className="mt-[clamp(2.5rem,5vw,4.5rem)]">
          {experience.map((job) => (
            <li key={job.company} className="relative grid gap-x-10 gap-y-5 border-t border-line py-9 lg:grid-cols-12 lg:py-14">
              <span data-draw aria-hidden className="absolute inset-x-0 -top-px h-[3px] origin-left bg-ink" />
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-28">
                  <p className="flex flex-wrap items-center gap-3 font-bold">
                    {job.period}
                    {job.current && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3 py-0.5 text-sm">
                        <span className="size-1.5 rounded-full bg-ink" aria-hidden /> Current role
                      </span>
                    )}
                  </p>
                  <h3 className="display mt-3 text-subhead leading-none">{job.company}</h3>
                  <p className="mt-2 text-lg text-mute">{job.role}</p>
                </div>
              </div>
              <ul className="grid gap-4 lg:col-span-7">
                {job.points.map((point) => (
                  <li key={point} data-up className="flex gap-4 text-lg leading-relaxed">
                    <Glyph name="spark" className="mt-[0.45em] size-3.5" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <h3 className="display mt-10 text-subhead">Education</h3>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {education.map((item) => (
            <li key={item.title} data-up className="flex flex-col justify-between gap-10 rounded-3xl border border-line bg-card p-6 sm:p-8">
              <p className="font-bold text-mute">{item.period}</p>
              <div>
                <p className="display text-[clamp(1.4rem,2.2vw,2rem)] leading-tight">{item.title}</p>
                <p className="mt-2 text-mute">{item.place}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
