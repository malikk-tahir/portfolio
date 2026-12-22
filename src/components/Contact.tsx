import Image from "next/image";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import CopyEmail from "@/components/CopyEmail";
import { LuArrowUp } from "react-icons/lu";
import Glyph, { GlyphCycle } from "@/components/Glyph";
import Heading from "@/components/Heading";
import SectionLink from "@/components/SectionLink";
import { site } from "@/data/site";

const external = { target: "_blank", rel: "noopener noreferrer" };
const outline = "pill border border-line-dark hover:border-paper hover:bg-paper hover:text-ink";

export default function Contact({ resumeReady }: { resumeReady: boolean }) {
  const [user, domain] = site.email.split("@");
  const dot = domain.lastIndexOf(".");
  const socials = [
    { href: site.github, label: "GitHub", Icon: FaGithub },
    { href: site.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
  ].filter((item) => item.href);

  return (
    <footer id="contact" aria-labelledby="contact-title" className="on-dark seam relative overflow-hidden bg-night pt-[clamp(5rem,9vw,8rem)] text-paper">
      <div className="shell relative z-10">
        <Heading id="contact-title" glyph="spark" className="text-[clamp(2.4rem,5vw,4.5rem)]">Let&apos;s talk</Heading>
        <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`} className="display mt-[clamp(2rem,4vw,3.5rem)] block w-fit text-[clamp(2.35rem,8.2vw,8rem)] lowercase leading-[1.02] transition-colors duration-300 hover:text-lime">
          <span className="block overflow-hidden pb-[0.12em]"><span data-rise className="block">{user}<span className="text-lime">@</span></span></span>
          <span className="-mt-[0.1em] block overflow-hidden pb-[0.12em]"><span data-rise className="block">{domain.slice(0, dot)}<span className="text-lime">{domain.slice(dot)}</span></span></span>
        </a>
      </div>

      <div className="shell relative z-10 mt-8 lg:flex lg:min-h-[26rem] lg:flex-col lg:justify-between">
        <div className="lg:max-w-[54%]">
          <p className="text-lg">I&apos;m open to</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {site.openTo.map((item) => <li key={item} className="rounded-full border border-line-dark px-4 py-1.5 font-bold">{item}</li>)}
          </ul>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <CopyEmail />
            {site.whatsapp && <a href={`https://wa.me/${site.whatsapp}`} {...external} className={outline}><FaWhatsapp aria-hidden className="size-4" /> WhatsApp me</a>}
            {resumeReady && <a href={site.resumePath} download className={outline}>Resume</a>}
          </div>
          {socials.length > 0 && (
            <ul className="mt-8 flex gap-3 border-t border-line-dark pt-6">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} {...external} aria-label={label} className="grid size-14 place-items-center rounded-full border border-line-dark transition-colors hover:bg-lime hover:text-ink"><Icon aria-hidden className="size-5" /></a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line-dark py-6 text-fog lg:max-w-[54%]">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>{site.location}</span>
          <SectionLink to="top" className="-my-2 inline-flex items-center gap-1.5 py-2 text-paper hover:text-lime">Back to top <LuArrowUp aria-hidden className="size-4" /></SectionLink>
        </div>
      </div>

      <div className="pointer-events-none relative mx-auto h-[clamp(22rem,105vw,32rem)] w-[min(92vw,28rem)] lg:absolute lg:bottom-0 lg:right-[4vw] lg:h-[min(40rem,74%,76svh)] lg:w-[min(36vw,27rem)]">
        <div data-drift="-14" className="absolute inset-x-[-4%] top-[6%] aspect-square"><Glyph name="flower" data-spin="" className="size-full text-lime" /></div>
        <div data-drift="6" className="absolute inset-0"><Image src="/tahir.webp" alt="" fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-contain object-bottom" /></div>
        <p data-bubble className="absolute left-0 top-[12%] flex origin-bottom-right items-center gap-2 rounded-2xl rounded-br-sm bg-paper px-4 py-2.5 font-black text-ink lg:left-[-6%]">
          Hi there! <GlyphCycle names={["spark", "burst"]} className="text-ink" />
        </p>
      </div>
    </footer>
  );
}
