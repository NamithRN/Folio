import type { CategoryId, Item, Profile, Section, SectionType } from "../types";
import { createSection, uid } from "./sections";

export interface CategoryInfo {
  id: CategoryId;
  label: string;
  short: string;
  blurb: string;
  emoji: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { id: "developer", label: "Developer", short: "Developer", blurb: "Engineers, hackers & open-source builders", emoji: "⌨️" },
  { id: "designer", label: "Designer", short: "Designer", blurb: "Product, brand & interaction designers", emoji: "🎨" },
  { id: "student", label: "Student", short: "Student", blurb: "Grads, interns & first-time job seekers", emoji: "🎓" },
  { id: "photographer", label: "Photographer", short: "Photographer", blurb: "Image-first galleries and series", emoji: "📷" },
  { id: "freelancer", label: "Freelancer", short: "Freelancer", blurb: "Services, pricing and proof that sells", emoji: "🧑‍💻" },
  { id: "artist", label: "Artist & Creator", short: "Artist", blurb: "Illustrators, makers and video creators", emoji: "🖌️" },
  { id: "business", label: "Business", short: "Business", blurb: "Studios, agencies and small teams", emoji: "🏢" },
  { id: "personal", label: "Personal", short: "Personal", blurb: "A tiny home on the internet, just for you", emoji: "🌿" },
];

type P = [title: string, meta: string, text: string, tags: string];

interface Spec {
  name: string;
  role: string;
  tagline: string;
  location: string;
  about: string;
  stats: [string, string][];
  skills: [string, string, number][];
  experience: [string, string, string, string][];
  education: [string, string, string, string][];
  projects: P[];
  services: [string, string, string][];
  order: SectionType[];
  titles?: Partial<Record<SectionType, string>>;
  cta?: [string, string];
  eyebrow: string;
}

const SPECS: Record<CategoryId, Spec> = {
  developer: {
    name: "Alex Rivera",
    role: "Full-stack Engineer",
    tagline: "I build fast, accessible products and the open-source tools behind them.",
    location: "Berlin, Germany",
    about:
      "I'm a full-stack engineer with eight years of experience shipping products used by millions. I care about performance, developer experience and clean APIs — and I maintain a handful of open-source libraries in my spare time.",
    stats: [["8+", "Years shipping"], ["40+", "Open-source repos"], ["12k", "GitHub stars"]],
    skills: [
      ["TypeScript", "Languages", 95], ["Rust", "Languages", 70], ["Python", "Languages", 80],
      ["React", "Frontend", 95], ["Next.js", "Frontend", 90], ["Node.js", "Backend", 90],
      ["PostgreSQL", "Data", 85], ["Docker", "Infra", 80],
    ],
    experience: [
      ["Staff Engineer", "Northwind", "2022 — Now", "Leading the platform team. Cut build times by 70% and shipped a design system used by 30 squads."],
      ["Senior Engineer", "Lumen Labs", "2018 — 2022", "Built real-time collaboration features and scaled the API to 5M requests per day."],
    ],
    education: [["B.Sc. Computer Science", "TU Berlin", "2012 — 2016", "Focus on distributed systems and compilers."]],
    projects: [
      ["Fluxo", "2025 · Creator", "A tiny state-management library with first-class TypeScript support. 4kb gzipped.", "TypeScript, Open source"],
      ["Pulse CI", "2024 · Lead", "A zero-config CI dashboard that makes flaky tests impossible to ignore.", "Rust, React, Postgres"],
      ["Docker Atlas", "2023 · Maintainer", "Visualize any docker-compose stack as an interactive graph.", "Node, D3, Docker"],
    ],
    services: [],
    order: ["hero", "about", "skills", "experience", "projects", "github", "certifications", "contact", "social"],
    titles: { projects: "Selected projects", github: "Open source" },
    eyebrow: "Open to new roles",
  },
  designer: {
    name: "Maya Chen",
    role: "Product & Brand Designer",
    tagline: "Designing calm, considered digital products for ambitious teams.",
    location: "London, UK",
    about:
      "I'm a designer who loves turning messy problems into simple, beautiful interfaces. Over the last decade I've partnered with startups and global brands on product design, identity systems and motion.",
    stats: [["10", "Years designing"], ["60+", "Brands served"], ["9", "Design awards"]],
    skills: [
      ["Figma", "Tools", 98], ["Prototyping", "Craft", 92], ["Brand identity", "Craft", 90],
      ["Design systems", "Craft", 94], ["Motion", "Craft", 78], ["UX research", "Craft", 82],
    ],
    experience: [
      ["Design Lead", "Studio Oak", "2021 — Now", "Leading a team of six designers across product and brand."],
      ["Senior Designer", "Kite & Co.", "2016 — 2021", "Redesigned the flagship app, lifting activation by 38%."],
    ],
    education: [["BA Graphic Design", "Central Saint Martins", "2011 — 2014", ""]],
    projects: [
      ["Orbit Banking", "2025 · Product design", "A friendly mobile bank for freelancers — from research to launch.", "Product, Mobile, Fintech"],
      ["Moss Coffee", "2024 · Identity", "A warm, tactile brand system for a specialty roaster.", "Branding, Packaging"],
      ["Atlas Design System", "2023 · Systems", "A scalable design system with 200+ components and tokens.", "Systems, Figma"],
    ],
    services: [
      ["Product design", "End-to-end UX and UI for web and mobile products.", "From $6k"],
      ["Brand identity", "Logos, typography, colour and guidelines that scale.", "From $4k"],
      ["Design systems", "Tokens, components and documentation for your team.", "From $8k"],
    ],
    order: ["hero", "projects", "about", "services", "testimonials", "skills", "experience", "contact", "social"],
    titles: { projects: "Selected work" },
    eyebrow: "Booking projects for next quarter",
  },
  student: {
    name: "Priya Nair",
    role: "Computer Science Student",
    tagline: "Curious, hands-on and always building. Looking for my first internship.",
    location: "Bengaluru, India",
    about:
      "I'm a third-year computer science student who loves turning ideas into working prototypes. I've led two hackathon teams, contribute to open source and tutor juniors in algorithms.",
    stats: [["9.1", "CGPA"], ["3", "Hackathon wins"], ["15", "Projects built"]],
    skills: [
      ["Python", "Languages", 88], ["JavaScript", "Languages", 82], ["C++", "Languages", 75],
      ["React", "Web", 78], ["SQL", "Data", 72], ["Git", "Tools", 85],
    ],
    experience: [["Summer Intern", "Tech Mahindra", "May — Jul 2025", "Built an internal dashboard that saved the team five hours a week."]],
    education: [
      ["B.Tech Computer Science", "IIIT Bangalore", "2023 — 2027", "Relevant: Data Structures, ML, Databases, OS."],
      ["Senior Secondary", "Delhi Public School", "2021 — 2023", "98% in Science stream."],
    ],
    projects: [
      ["StudyBuddy", "2025 · Hackathon winner", "A web app that turns lecture notes into flashcards using AI.", "React, Python, AI"],
      ["Campus Maps", "2024 · Team lead", "An indoor navigation app for a 40-acre campus.", "Flutter, Firebase"],
      ["Algo Visualizer", "2024 · Solo", "Interactive visualizations of 20 classic algorithms.", "JavaScript, Canvas"],
    ],
    services: [],
    order: ["hero", "about", "education", "skills", "projects", "achievements", "certifications", "resume", "contact", "social"],
    cta: ["View projects", "Download CV"],
    eyebrow: "Seeking summer 2026 internships",
  },
  photographer: {
    name: "Lucas Moreau",
    role: "Documentary & Travel Photographer",
    tagline: "Quiet frames from loud places. Based in Lisbon, shooting everywhere.",
    location: "Lisbon, Portugal",
    about:
      "I've spent twelve years photographing people and places — from fishing villages to fashion weeks. My work has appeared in National Geographic, Kinfolk and The Guardian.",
    stats: [["12", "Years behind the lens"], ["48", "Countries"], ["6", "Exhibitions"]],
    skills: [],
    experience: [],
    education: [],
    projects: [
      ["Salt & Silence", "2025 · Portugal", "A series on the last wooden-boat fishermen of the Algarve.", "Documentary, Black & white"],
      ["Neon Rain", "2024 · Tokyo", "Night walks through rain-soaked Shinjuku.", "Street, Colour"],
      ["The Long Road", "2023 · Morocco", "Three weeks across the Atlas on a borrowed motorbike.", "Travel, Film"],
    ],
    services: [
      ["Editorial", "Magazine & brand storytelling commissions.", "Day rate"],
      ["Portraits", "Natural-light portraits for teams and individuals.", "From €450"],
      ["Prints", "Museum-grade fine art prints, signed and numbered.", "From €120"],
    ],
    order: ["hero", "projects", "about", "services", "achievements", "testimonials", "contact", "social"],
    titles: { projects: "Series", achievements: "Features & awards" },
    cta: ["See the work", "Book a shoot"],
    eyebrow: "Now booking 2026",
  },
  freelancer: {
    name: "Sam Okafor",
    role: "Freelance Web Developer",
    tagline: "I help small businesses launch fast, beautiful websites that actually convert.",
    location: "Lagos · Working worldwide",
    about:
      "For six years I've partnered with founders and agencies to ship websites, shops and web apps — on time and on budget. You get one point of contact, clear communication and work you'll be proud of.",
    stats: [["80+", "Projects delivered"], ["96%", "Repeat clients"], ["24h", "Reply time"]],
    skills: [
      ["Webflow", "Tools", 92], ["Next.js", "Code", 90], ["Shopify", "Tools", 85],
      ["Figma", "Design", 80], ["SEO", "Growth", 82], ["Copywriting", "Growth", 70],
    ],
    experience: [],
    education: [],
    projects: [
      ["Bloom Florist", "2025 · E-commerce", "A same-day delivery shop that tripled online orders in two months.", "Shopify, Branding"],
      ["Northpeak Legal", "2025 · Website", "A refined, fast marketing site for a boutique law firm.", "Next.js, CMS"],
      ["Fitly", "2024 · Web app", "A booking platform for 40+ independent fitness coaches.", "React, Stripe"],
    ],
    services: [
      ["Launch website", "Strategy, design and build of a 5-page site in two weeks.", "From $2,400"],
      ["E-commerce", "Shopify or custom storefronts optimised for conversion.", "From $4,500"],
      ["Retainer", "Ongoing improvements, speed and support each month.", "$900 / mo"],
    ],
    order: ["hero", "services", "projects", "testimonials", "about", "skills", "contact", "social"],
    cta: ["See my work", "Book a call"],
    eyebrow: "2 spots open this month",
  },
  artist: {
    name: "Noor Hassan",
    role: "Illustrator & Creator",
    tagline: "Soft shapes, loud colour and tiny worlds you can get lost in.",
    location: "Toronto, Canada",
    about:
      "I'm an illustrator and creator making picture books, posters and animated shorts. I share my process every week with a community of 90k wonderful humans.",
    stats: [["90k", "Community"], ["14", "Books illustrated"], ["200+", "Prints sold monthly"]],
    skills: [
      ["Procreate", "Tools", 96], ["Gouache", "Traditional", 88], ["Animation", "Digital", 74],
      ["Character design", "Craft", 92],
    ],
    experience: [],
    education: [],
    projects: [
      ["Little Moon", "2025 · Picture book", "A bedtime story about a moon who is afraid of the dark.", "Illustration, Book"],
      ["Garden Club", "2024 · Print series", "Twelve botanical prints in a warm, sun-bleached palette.", "Gouache, Prints"],
      ["Paper Cities", "2023 · Short film", "A 2-minute stop-motion short built from cut paper.", "Animation, Film"],
    ],
    services: [
      ["Commissions", "Custom illustrations for books, brands and editorial.", "From $600"],
      ["Prints & merch", "Limited prints and stickers, shipped worldwide.", "From $18"],
    ],
    order: ["hero", "projects", "about", "services", "achievements", "testimonials", "contact", "social"],
    titles: { projects: "Selected works", services: "Shop & commissions" },
    cta: ["Browse works", "Commission me"],
    eyebrow: "Commissions open",
  },
  business: {
    name: "Brightside Studio",
    role: "Digital product studio",
    tagline: "We design and build digital products for companies that want to grow.",
    location: "New York · Remote",
    about:
      "Brightside is a team of designers, engineers and strategists. Since 2016 we've helped 120+ companies — from seed-stage startups to Fortune 500s — launch products people love.",
    stats: [["120+", "Clients served"], ["9", "Years in business"], ["4.9", "Average rating"]],
    skills: [],
    experience: [],
    education: [],
    projects: [
      ["Helio Energy", "2025 · Platform", "A customer portal that reduced support calls by 45%.", "Strategy, Product, Web"],
      ["Verde Foods", "2024 · Rebrand", "Brand and e-commerce redesign for a 200-store grocer.", "Brand, E-commerce"],
      ["Kora Health", "2023 · App", "A patient app with 300k monthly active users.", "Mobile, Healthcare"],
    ],
    services: [
      ["Strategy", "Research, positioning and roadmaps that align your team.", "Workshops"],
      ["Design", "Brand, product and web design with a focus on clarity.", "Projects"],
      ["Engineering", "Scalable web and mobile apps, built to last.", "Teams"],
    ],
    order: ["hero", "about", "services", "projects", "testimonials", "achievements", "work", "contact", "social"],
    titles: { projects: "Case studies", work: "Trusted by", achievements: "Recognition" },
    cta: ["See case studies", "Start a project"],
    eyebrow: "Taking on Q1 projects",
  },
  personal: {
    name: "Jordan Lee",
    role: "Writer, maker & occasional photographer",
    tagline: "Hi, I'm Jordan. This is my little corner of the internet.",
    location: "Portland, USA",
    about:
      "I write about design and technology, build small tools for fun, and take far too many photos of my dog. By day I work in product; by night I tinker.",
    stats: [["200+", "Posts written"], ["30", "Side projects"], ["1", "Very good dog"]],
    skills: [
      ["Writing", "Craft", 90], ["Product thinking", "Craft", 85], ["Photography", "Hobby", 70], ["Woodworking", "Hobby", 55],
    ],
    experience: [
      ["Product Manager", "Fieldnote", "2020 — Now", "Building tools for thoughtful note-takers."],
      ["Writer", "Freelance", "2016 — 2020", "Essays and features for magazines and newsletters."],
    ],
    education: [],
    projects: [
      ["Quiet Hours", "2025 · Newsletter", "A weekly letter about slow technology. 12,000 subscribers.", "Writing, Newsletter"],
      ["Tiny Timer", "2024 · Side project", "A minimalist focus timer for the menu bar.", "Swift, macOS"],
      ["Trail Notes", "2023 · Zine", "A hand-printed zine of hikes around the Pacific Northwest.", "Print, Photography"],
    ],
    services: [],
    order: ["hero", "about", "projects", "experience", "skills", "custom", "contact", "social"],
    cta: ["Read my work", "Say hello"],
    eyebrow: "Currently: writing a book",
  },
};

const item = (p: Partial<Item> & { title: string }): Item => ({ id: uid(), ...p });

export interface Sample {
  profile: Profile;
  sections: Section[];
}

export const buildSample = (cat: CategoryId): Sample => {
  const s = SPECS[cat];
  const email = `hello@${s.name.toLowerCase().replace(/[^a-z]/g, "")}.com`;
  const profile: Profile = { name: s.name, role: s.role, tagline: s.tagline, email, location: s.location, avatar: "" };

  const makers: Partial<Record<SectionType, () => Section>> = {
    hero: () =>
      createSection("hero", {
        fields: {
          eyebrow: s.eyebrow,
          cta: s.cta?.[0] ?? "View my work",
          ctaLink: "#projects",
          cta2: s.cta?.[1] ?? "Get in touch",
          cta2Link: cat === "student" ? "#resume" : "#contact",
        },
      }),
    about: () =>
      createSection("about", {
        fields: { body: s.about, image: "" },
        items: s.stats.map(([title, subtitle]) => item({ title, subtitle })),
      }),
    skills: () => createSection("skills", { items: s.skills.map(([title, subtitle, level]) => item({ title, subtitle, level })) }),
    experience: () =>
      createSection("experience", {
        items: s.experience.map(([title, subtitle, meta, text]) => item({ title, subtitle, meta, text })),
      }),
    education: () =>
      createSection("education", {
        items: s.education.map(([title, subtitle, meta, text]) => item({ title, subtitle, meta, text })),
      }),
    projects: () =>
      createSection("projects", {
        items: s.projects.map(([title, meta, text, tags]) => item({ title, meta, text, tags, link: "#" })),
      }),
    github: () => createSection("github"),
    achievements: () =>
      createSection("achievements", {
        items: [
          item({ title: "Site of the Day", subtitle: "Awwwards", meta: "2025", text: "Recognised for design and interaction on a flagship project." }),
          item({ title: "Featured Creator", subtitle: "Behance", meta: "2024", text: "Selected among the top creators of the year." }),
          item({ title: "Best in Category", subtitle: "Webby Awards", meta: "2023", text: "Honoured for craft and clarity." }),
        ],
      }),
    certifications: () =>
      createSection("certifications", {
        items: [
          item({ title: "AWS Certified Solutions Architect", subtitle: "Amazon Web Services", meta: "2025", link: "#" }),
          item({ title: "Google UX Design Certificate", subtitle: "Google · Coursera", meta: "2024", link: "#" }),
          item({ title: "Meta Front-End Developer", subtitle: "Meta · Coursera", meta: "2023", link: "#" }),
        ],
      }),
    services: () =>
      createSection("services", { items: s.services.map(([title, text, meta]) => item({ title, text, meta })) }),
    testimonials: () =>
      createSection("testimonials", {
        items: [
          item({ text: "Absolutely delightful to work with. The result was better than we imagined and arrived ahead of schedule.", title: "Jane Cooper", subtitle: "Founder, Brightly" }),
          item({ text: "Thoughtful, fast and detail-obsessed. We've already booked the next project.", title: "Marcus Webb", subtitle: "Creative Director, Halo" }),
          item({ text: "A rare mix of taste and technical skill. Highly recommended.", title: "Aiko Tanaka", subtitle: "Product Lead, Nori" }),
        ],
      }),
    work: () =>
      createSection("work", {
        items: [
          item({ title: "Northwind", subtitle: "Lead", meta: "2022 — Now", link: "#" }),
          item({ title: "Lumen Labs", subtitle: "Senior", meta: "2019 — 2022", link: "#" }),
          item({ title: "Kite & Co.", subtitle: "Associate", meta: "2016 — 2019", link: "#" }),
          item({ title: "Studio Oak", subtitle: "Intern", meta: "2015", link: "#" }),
        ],
      }),
    resume: () => createSection("resume", { fields: { body: "A one-page summary of my experience, skills and education.", button: "Download CV", link: "#" } }),
    contact: () => createSection("contact", { fields: { email } }),
    social: () =>
      createSection("social", {
        items: [
          item({ title: "GitHub", link: "https://github.com/" }),
          item({ title: "LinkedIn", link: "https://linkedin.com/" }),
          item({ title: "X / Twitter", link: "https://x.com/" }),
          item({ title: "Instagram", link: "https://instagram.com/" }),
        ],
      }),
    custom: () =>
      createSection("custom", {
        title: "Now",
        fields: { body: "What I'm up to this season — reading, building and learning in public.", image: "", button: "", link: "" },
        items: [
          item({ title: "Reading", text: "The Creative Act by Rick Rubin" }),
          item({ title: "Building", text: "A tiny open-source habit tracker" }),
          item({ title: "Listening", text: "Long ambient albums for deep work" }),
        ],
      }),
  };

  const sections = s.order.map((type) => {
    const sec = makers[type]!();
    const t = s.titles?.[type];
    return t ? { ...sec, title: t } : sec;
  });

  return { profile, sections };
};
