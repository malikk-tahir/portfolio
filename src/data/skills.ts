import type { GlyphName } from "@/components/Glyph";

export const capabilities: { id: string; title: string; glyph: GlyphName; summary: string; skills: string[] }[] = [
  {
    id: "frontend",
    title: "Frontend",
    glyph: "pinwheel",
    summary: "Responsive, mobile-first interfaces built from reusable components, with motion where it helps.",
    skills: ["HTML", "CSS", "JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "Redux Toolkit", "Shadcn UI", "Framer Motion", "GSAP"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    glyph: "burst",
    summary: "REST APIs and server-side logic with a clear structure, from routing to scheduled jobs.",
    skills: ["Node.js", "Express.js", "REST APIs", "MVC Architecture", "Cron jobs"],
  },
  {
    id: "data",
    title: "Data & Auth",
    glyph: "dots",
    summary: "Database schemas, queries and sign-in that keep an application's data organised and protected.",
    skills: ["MongoDB", "Mongoose", "Schema design", "JWT Authentication"],
  },
  {
    id: "integrations",
    title: "Integrations",
    glyph: "atom",
    summary: "Third-party services wired in to automate bookings, alerts and content publishing.",
    skills: ["WhatsApp Cloud API", "WordPress", "Email Notifications"],
  },
  {
    id: "seo",
    title: "SEO & Speed",
    glyph: "spark",
    summary: "Pages that load quickly and can be found, measured with real tools after launch.",
    skills: ["On-page SEO", "Google Search Console", "GTmetrix"],
  },
  {
    id: "deployment",
    title: "Tools & Deployment",
    glyph: "flower",
    summary: "Version control, testing and hosting: what it takes to get the work live and keep it there.",
    skills: ["Git & GitHub", "Postman", "VS Code", "Vercel", "Render", "cPanel"],
  },
];
