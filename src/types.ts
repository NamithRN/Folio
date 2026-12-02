export type SectionType =
  | "hero"
  | "about"
  | "skills"
  | "experience"
  | "education"
  | "projects"
  | "github"
  | "achievements"
  | "certifications"
  | "services"
  | "testimonials"
  | "work"
  | "resume"
  | "contact"
  | "social"
  | "custom";

export type CategoryId =
  | "developer"
  | "designer"
  | "student"
  | "photographer"
  | "freelancer"
  | "artist"
  | "business"
  | "personal";

export interface Item {
  id: string;
  title: string;
  subtitle?: string;
  meta?: string;
  text?: string;
  link?: string;
  image?: string;
  tags?: string;
  level?: number;
}

export interface Section {
  id: string;
  type: SectionType;
  enabled: boolean;
  title: string;
  fields: Record<string, string>;
  items: Item[];
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  email: string;
  location: string;
  avatar: string;
}

export type HeroLayout = "split" | "center" | "editorial" | "bold" | "card";
export type NavStyle = "bar" | "floating" | "minimal" | "side";
export type CardStyle = "outline" | "soft" | "shadow" | "flat";
export type ProjectsLayout = "grid" | "list" | "featured" | "masonry";
export type SkillsLayout = "chips" | "bars" | "grid";
export type HeadingStyle = "numbered" | "line" | "plain";
export type Density = "compact" | "comfortable" | "spacious";

export interface Favicon {
  text: string;
  bg: string;
  color: string;
  shape: "rounded" | "circle" | "square";
}

export interface Design {
  bg: string;
  fg: string;
  accent: string;
  headingFont: string;
  bodyFont: string;
  radius: number;
  hero: HeroLayout;
  nav: NavStyle;
  card: CardStyle;
  projects: ProjectsLayout;
  skills: SkillsLayout;
  headingStyle: HeadingStyle;
  density: Density;
  width: number;
  uppercaseLabels: boolean;
  animations: boolean;
}

export interface Settings {
  siteTitle: string;
  description: string;
  lang: string;
  brand: string;
  favicon: Favicon;
  customCss: string;
  customHead: string;
  showBranding: boolean;
  backToTop: boolean;
}

export interface Project {
  templateId: string;
  category: CategoryId;
  profile: Profile;
  sections: Section[];
  design: Design;
  settings: Settings;
}

export interface Template {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  design: Design;
}
