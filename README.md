# Portfolio

Next.js, Tailwind CSS and GSAP. Run with `npm run dev`.

## Make it yours

| What | Where |
| --- | --- |
| Email, GitHub, LinkedIn, availability line | `src/data/site.ts` |
| Projects, demo and repository links | `src/data/projects.ts` |
| Project screenshots | add to `public/projects/`, then set `image` on the project |
| Education, internship, dates (`[bracketed]` text is a placeholder) | `src/data/journey.ts` |
| Skills and their notes | `src/data/skills.ts` |
| Resume | save as `public/resume.pdf`, then rebuild |
| Contact form delivery | copy `.env.example` to `.env.local` and set `CONTACT_WEBHOOK_URL` |

## Animation

- **Smooth scrolling:** Lenis, driven by GSAP's ticker (`src/components/SmoothScroll.tsx`).
- **Pinned horizontal projects:** `src/components/Projects.tsx` (tablet and up; phones stack).
- **React Bits components:** ScrollVelocity (drift walls), ScrollReveal, ScrollFloat,
  VariableProximity, CurvedLoop, Magnet, DecryptedText, LogoLoop and Lanyard, all in
  `src/components/`. Add more with `npx shadcn@latest add @react-bits/<Name>-TS-TW`.
- **Shared scroll effects:** opt-in data attributes documented in `src/components/ScrollMotion.tsx`.

Everything falls back to a static page for visitors who prefer reduced motion.
