// ---------------------------------------------------------------------------
// All editable site content lives in this one file.
// Replace the placeholder strings below with your real info — nothing else
// in the codebase needs to change.
// ---------------------------------------------------------------------------

export const siteConfig = {
  name: "Alexandru Parcioaga",
  title: "Software Engineer",
  tagline: "I build fast, reliable software and enjoy solving hard problems.",
  location: "Your City, Country",
  email: "parc.alexandru@gmail.com",
  resumeUrl: "#", // link to a hosted PDF resume, or leave as "#"
  social: {
    github: "https://github.com/your-username",
    linkedin: "https://linkedin.com/in/your-username",
    twitter: "",
  },
};

export const about = {
  heading: "About Me",
  paragraphs: [
    "Placeholder bio — replace with a couple of sentences about your background, what you work on, and what drives you.",
    "Add a second paragraph here about your experience, interests, or what kind of work you're looking for next.",
  ],
};

export type Skill = {
  category: string;
  items: string[];
};

export const skills: Skill[] = [
  {
    category: "Languages",
    items: ["TypeScript", "Python", "Go", "SQL"],
  },
  {
    category: "Frameworks",
    items: ["React", "Next.js", "Node.js"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "Docker", "AWS", "Vercel"],
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export const experience: ExperienceItem[] = [
  {
    role: "Job Title",
    company: "Company Name",
    period: "2023 — Present",
    description:
      "Placeholder description of responsibilities and impact in this role. Keep it to 1-2 sentences.",
  },
  {
    role: "Job Title",
    company: "Company Name",
    period: "2021 — 2023",
    description:
      "Placeholder description of responsibilities and impact in this role. Keep it to 1-2 sentences.",
  },
];
