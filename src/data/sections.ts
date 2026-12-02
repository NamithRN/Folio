import type { Item, Section, SectionType } from "../types";

export type FieldKind = "text" | "area" | "url" | "image" | "tags" | "number";
export interface FieldDef {
  key: string;
  label: string;
  kind: FieldKind;
  placeholder?: string;
}

export interface SectionDef {
  type: SectionType;
  label: string;
  desc: string;
  emoji: string;
  fields: FieldDef[];
  itemLabel?: string;
  itemFields?: FieldDef[];
  defaultTitle: string;
  /** whether it shows in the nav */
  nav: boolean;
  unique?: boolean;
}

const t = (key: string, label: string, placeholder?: string): FieldDef => ({ key, label, kind: "text", placeholder });
const a = (key: string, label: string, placeholder?: string): FieldDef => ({ key, label, kind: "area", placeholder });
const u = (key: string, label: string, placeholder?: string): FieldDef => ({ key, label, kind: "url", placeholder });
const img = (key: string, label: string): FieldDef => ({ key, label, kind: "image" });
const tags = (key: string, label: string): FieldDef => ({ key, label, kind: "tags", placeholder: "React, Design, Motion" });
const num = (key: string, label: string): FieldDef => ({ key, label, kind: "number" });

export const SECTION_DEFS: Record<SectionType, SectionDef> = {
  hero: {
    type: "hero",
    label: "Hero / Introduction",
    emoji: "👋",
    desc: "Your big first impression.",
    defaultTitle: "Home",
    nav: false,
    unique: true,
    fields: [
      t("eyebrow", "Badge", "Available for new projects"),
      t("cta", "Primary button", "View my work"),
      u("ctaLink", "Primary link", "#projects"),
      t("cta2", "Secondary button", "Get in touch"),
      u("cta2Link", "Secondary link", "#contact"),
    ],
  },
  about: {
    type: "about",
    label: "About Me",
    emoji: "🙂",
    desc: "Your story, with optional stats.",
    defaultTitle: "About",
    nav: true,
    fields: [a("body", "Your story"), img("image", "Photo")],
    itemLabel: "Stat",
    itemFields: [t("title", "Value", "5+"), t("subtitle", "Label", "Years of experience")],
  },
  skills: {
    type: "skills",
    label: "Skills & Technologies",
    emoji: "⚡",
    desc: "Tools, languages and strengths.",
    defaultTitle: "Skills",
    nav: true,
    fields: [],
    itemLabel: "Skill",
    itemFields: [t("title", "Skill", "TypeScript"), t("subtitle", "Group (optional)", "Frontend"), num("level", "Level (0–100)")],
  },
  experience: {
    type: "experience",
    label: "Experience",
    emoji: "🧭",
    desc: "Your journey as a timeline.",
    defaultTitle: "Experience",
    nav: true,
    fields: [],
    itemLabel: "Role",
    itemFields: [t("title", "Role", "Senior Engineer"), t("subtitle", "Company", "Acme Inc."), t("meta", "Dates", "2021 — Now"), a("text", "Description")],
  },
  education: {
    type: "education",
    label: "Education",
    emoji: "🎓",
    desc: "Degrees, schools and courses.",
    defaultTitle: "Education",
    nav: true,
    fields: [],
    itemLabel: "School",
    itemFields: [t("title", "Degree / Course", "B.Sc. Computer Science"), t("subtitle", "Institution", "State University"), t("meta", "Years", "2016 — 2020"), a("text", "Notes")],
  },
  projects: {
    type: "projects",
    label: "Projects & Case Studies",
    emoji: "🗂️",
    desc: "Your best work, beautifully shown.",
    defaultTitle: "Selected Work",
    nav: true,
    fields: [],
    itemLabel: "Project",
    itemFields: [t("title", "Title", "Project name"), t("meta", "Year / Role", "2025 · Lead"), a("text", "Summary"), tags("tags", "Tags"), u("link", "Link", "https://"), img("image", "Cover image")],
  },
  github: {
    type: "github",
    label: "GitHub Contributions",
    emoji: "🐙",
    desc: "Live contribution graph and top repos.",
    defaultTitle: "Open Source",
    nav: true,
    fields: [t("username", "GitHub username", "NamithRN"), t("repos", "Show top repositories (yes/no)", "yes")],
  },
  achievements: {
    type: "achievements",
    label: "Achievements & Awards",
    emoji: "🏆",
    desc: "Wins, press and recognition.",
    defaultTitle: "Awards",
    nav: true,
    fields: [],
    itemLabel: "Award",
    itemFields: [t("title", "Title", "Site of the Day"), t("subtitle", "Given by", "Awwwards"), t("meta", "Year", "2025"), a("text", "Details")],
  },
  certifications: {
    type: "certifications",
    label: "Certifications",
    emoji: "📜",
    desc: "Credentials and licenses.",
    defaultTitle: "Certifications",
    nav: true,
    fields: [],
    itemLabel: "Certificate",
    itemFields: [t("title", "Name", "AWS Solutions Architect"), t("subtitle", "Issuer", "Amazon Web Services"), t("meta", "Date", "2025"), u("link", "Credential link", "https://")],
  },
  services: {
    type: "services",
    label: "Services",
    emoji: "🛠️",
    desc: "What you offer and for how much.",
    defaultTitle: "Services",
    nav: true,
    fields: [],
    itemLabel: "Service",
    itemFields: [t("title", "Service", "Web design"), a("text", "Description"), t("meta", "Price / note", "From $1,500")],
  },
  testimonials: {
    type: "testimonials",
    label: "Testimonials",
    emoji: "💬",
    desc: "Kind words from clients.",
    defaultTitle: "Kind words",
    nav: true,
    fields: [],
    itemLabel: "Testimonial",
    itemFields: [a("text", "Quote"), t("title", "Name", "Jane Cooper"), t("subtitle", "Role / Company", "CEO, Brightly")],
  },
  work: {
    type: "work",
    label: "Work Experience",
    emoji: "💼",
    desc: "A clean table of where you've worked.",
    defaultTitle: "Work History",
    nav: true,
    fields: [],
    itemLabel: "Job",
    itemFields: [t("title", "Company", "Acme Inc."), t("subtitle", "Role", "Product Designer"), t("meta", "Dates", "2021 — 2024"), u("link", "Company link", "https://")],
  },
  resume: {
    type: "resume",
    label: "Resume / CV",
    emoji: "📄",
    desc: "A download button for your CV.",
    defaultTitle: "Resume",
    nav: true,
    fields: [a("body", "Short note"), t("button", "Button label", "Download CV"), u("link", "File or URL", "https://example.com/cv.pdf")],
  },
  contact: {
    type: "contact",
    label: "Contact Form",
    emoji: "✉️",
    desc: "Working form via email or Formspree.",
    defaultTitle: "Let's talk",
    nav: true,
    unique: true,
    fields: [
      a("body", "Intro text"),
      t("email", "Receiving email", "you@example.com"),
      u("action", "Form endpoint (optional)", "https://formspree.io/f/xxxx"),
      t("button", "Button label", "Send message"),
    ],
  },
  social: {
    type: "social",
    label: "Social Links",
    emoji: "🔗",
    desc: "Links to everywhere you live online.",
    defaultTitle: "Elsewhere",
    nav: false,
    fields: [],
    itemLabel: "Link",
    itemFields: [t("title", "Platform", "GitHub"), u("link", "URL", "https://github.com/you")],
  },
  custom: {
    type: "custom",
    label: "Custom Section",
    emoji: "✨",
    desc: "Anything you want — text, image, cards.",
    defaultTitle: "Something else",
    nav: true,
    fields: [a("body", "Text"), img("image", "Image"), t("button", "Button label"), u("link", "Button link")],
    itemLabel: "Card",
    itemFields: [t("title", "Title"), a("text", "Text"), u("link", "Link")],
  },
};

export const SECTION_ORDER: SectionType[] = [
  "hero",
  "about",
  "skills",
  "experience",
  "work",
  "education",
  "projects",
  "github",
  "achievements",
  "certifications",
  "services",
  "testimonials",
  "resume",
  "contact",
  "social",
  "custom",
];

export const uid = () => Math.random().toString(36).slice(2, 9);

export const newItem = (type: SectionType): Item => {
  const def = SECTION_DEFS[type];
  const it: Item = { id: uid(), title: "" };
  (def.itemFields ?? []).forEach((f) => {
    if (f.key === "level") it.level = 80;
    else if (f.key === "title") it.title = `New ${def.itemLabel?.toLowerCase() ?? "item"}`;
  });
  return it;
};

export const createSection = (type: SectionType, patch: Partial<Section> = {}): Section => {
  const def = SECTION_DEFS[type];
  const base: Section = {
    id: uid(),
    type,
    enabled: true,
    title: def.defaultTitle,
    fields: {},
    items: [],
  };
  if (type === "github") base.fields = { username: "NamithRN", repos: "yes" };
  if (type === "contact") base.fields = { body: "Have a project in mind? Drop me a line and I'll get back to you within 48 hours.", email: "", button: "Send message", action: "" };
  if (type === "resume") base.fields = { body: "A one-page summary of my experience, skills and education.", button: "Download CV", link: "#" };
  if (type === "hero") base.fields = { eyebrow: "Available for new projects", cta: "View my work", ctaLink: "#projects", cta2: "Get in touch", cta2Link: "#contact" };
  if (type === "about") base.fields = { body: "Tell people who you are, what you care about, and what you're working on right now.", image: "" };
  if (type === "custom") base.items = [newItem("custom")];
  return { ...base, ...patch, fields: { ...base.fields, ...(patch.fields ?? {}) } };
};
