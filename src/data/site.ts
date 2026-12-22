/** Personal details. Empty links stay hidden until you fill them in. */
export const site = {
  name: "Tahir Ikhlaq",
  role: "Full Stack Developer",
  title: "Tahir Ikhlaq | Full Stack Developer in Islamabad",
  description:
    "Full stack developer in Islamabad building and shipping production web applications with Next.js, React, Node.js, Express and MongoDB.",
  location: "Islamabad, Pakistan",
  email: "tahirikhlaq90@gmail.com",
  /** International format, digits only. Set to "" to hide the WhatsApp button. */
  whatsapp: "923015821810",
  github: "", // e.g. "https://github.com/your-username"
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
  /** Drop a PDF at public/resume.pdf and the download links appear. */
  resumePath: "/resume.pdf",
  openTo: ["Full stack roles", "Backend-leaning roles"],
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "What I do" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;
