export type Project = {
  slug: string;
  name: string;
  kind: string;
  year?: string;
  live?: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "water-walk",
    name: "Water Walk",
    kind: "Waterfront dining & events website",
    year: "2026",
    live: "https://thewaterwalk.co",
    summary:
      "The production website for a waterfront dining and entertainment destination at Head Qadirabad, home to four brands: Rizq, Bruzzos, Dunes and Fish Grills. I designed, built and deployed it end to end at Apex Marketing Agency. Live since July 2026.",
    highlights: [
      "The full site: home, about, experiences, events blog, contact and policy pages, plus a page for each brand with menus, galleries, FAQs and guest reviews.",
      "Table booking that saves to MongoDB and reaches the manager through the WhatsApp Cloud API and email.",
      "WordPress connected for events posts, with detail pages, authors, dates and categories.",
      "Search and speed work that has kept load times fast and layouts stable since launch, with steady organic clicks.",
    ],
    stack: ["Next.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "WordPress"],
  },
  {
    slug: "apex-ledger",
    name: "Apex Ledger",
    kind: "Finance, payroll & client management",
    year: "2026",
    summary:
      "An internal web app for Apex Marketing Agency that tracks company transactions, employee salaries and client projects, both monthly retainers and one-time work, in one place.",
    highlights: [
      "Dashboard with net balance, income against expenses, expense ratio, active client and staff counts, and a cash flow chart.",
      "Client management with a monthly billing-cycle ledger, unpaid and partial status, and payment recording.",
      "Employee records with salary cycle days, monthly salary records, due dates and pay actions.",
      "Office ledger by category, payment method and type, with filters and optional receipt uploads.",
    ],
    stack: ["Next.js", "Express.js", "TypeScript", "MongoDB", "JWT cookie auth", "Cron jobs"],
  },
  {
    slug: "awan-estate-ledger",
    name: "Awan Estate Ledger",
    kind: "Real estate, construction & finance management",
    year: "2026",
    summary:
      "A web app for Awan Real Estate and Constructors that manages construction projects, workers, property listings and daily transactions in one place.",
    highlights: [
      "Dashboard with construction project, property, housing society and worker counts, total construction budget and recent projects.",
      "Construction project records with budget, status and schedule, labour and material costs, payment recording and outstanding balances.",
      "Workers directory, property listings with price, size and sale status, and housing society files with installment plans.",
      "Personal income and expense ledger by category, with type and date filters and receipts.",
    ],
    stack: ["Next.js", "Express.js", "JavaScript", "MongoDB", "Zod", "JWT cookie auth"],
  },
];

/** Not shown yet: to be added back to the list above later. */
export const laterProjects: Project[] = [
  {
    slug: "donate-to-save",
    name: "DonateToSave",
    kind: "Blood management system",
    summary:
      "A blood bank management system that brings donors, patients and blood requests into one place, with matching, an AI chatbot and OCR built in.",
    highlights: ["Donor and patient management.", "Blood request and matching system.", "AI chatbot and OCR integration."],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
];
