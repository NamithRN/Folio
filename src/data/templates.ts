import type {
  CardStyle,
  CategoryId,
  Density,
  Design,
  HeadingStyle,
  HeroLayout,
  NavStyle,
  ProjectsLayout,
  SkillsLayout,
  Template,
} from "../types";
import { FONT_PAIRS, PALETTES } from "./palettes";
import { CATEGORIES } from "./samples";

const NAMES: Record<CategoryId, string[]> = {
  developer: ["Terminal", "Monolith", "Commit", "Syntax", "Kernel", "Stackwise", "Runtime", "Bytecode", "Pull Request", "Localhost", "Compile", "Open Source", "Segfault"],
  designer: ["Gridline", "Kerning", "Moodboard", "Pixel Perfect", "Bauhaus", "Swiss", "Atelier", "Wireframe", "Palette", "Typeset", "Whitespace", "Handoff", "Contrast"],
  student: ["Campus", "Syllabus", "Dean's List", "Notebook", "Thesis", "Graduate", "Freshman", "Lecture", "Capstone", "Internship", "Scholar", "Study Hall", "Cap & Gown"],
  photographer: ["Aperture", "Darkroom", "Negative", "Contact Sheet", "Shutter", "Golden Hour", "Exposure", "Monochrome", "Viewfinder", "Kodachrome", "Lightbox", "Focal", "Gallery Wall"],
  freelancer: ["Hire Me", "Solo", "Retainer", "Booked", "Client Zero", "Invoice", "Hustle", "Brief", "Quote", "Remote", "Gigwork", "Pitch", "Open Calendar"],
  artist: ["Canvas", "Sketchbook", "Gouache", "Ink & Wash", "Easel", "Palette Knife", "Zine", "Collage", "Studio Floor", "Brushwork", "Risograph", "Muse", "Doodle"],
  business: ["Agency", "Boardroom", "Ledger", "Studio One", "Partners", "Firm", "Venture", "Collective", "Headquarters", "Blueprint", "Metro", "Summit", "Atlas Co."],
  personal: ["Hello World", "Home", "Journal", "Postcard", "Porch", "Daybook", "Notes", "Bio", "Garden", "Letterbox", "Tiny Corner", "About Me", "Playground"],
};

const PALETTE_POOL: Record<CategoryId, string[]> = {
  developer: ["Ink", "Snow", "Midnight", "Paper", "Carbon", "Mist", "Forest", "Cobalt", "Slate", "Porcelain", "Noir", "Indigo", "Stone"],
  designer: ["Paper", "Lilac", "Cream", "Blush", "Snow", "Peach", "Stone", "Sky", "Rose", "Butter", "Plum", "Porcelain", "Coral"],
  student: ["Sky", "Mint", "Butter", "Snow", "Lilac", "Lemon", "Ice", "Peach", "Teal", "Indigo", "Paper", "Sage", "Cobalt"],
  photographer: ["Noir", "Porcelain", "Stone", "Espresso", "Snow", "Carbon", "Linen", "Ink", "Paper", "Sand", "Midnight", "Cream", "Slate"],
  freelancer: ["Paper", "Cobalt", "Mint", "Coral", "Snow", "Teal", "Peach", "Indigo", "Ink", "Lemon", "Sky", "Carbon", "Butter"],
  artist: ["Peach", "Lilac", "Rose", "Butter", "Blush", "Plum", "Mint", "Coral", "Cream", "Lemon", "Ink", "Sky", "Sage"],
  business: ["Snow", "Cobalt", "Slate", "Paper", "Teal", "Indigo", "Stone", "Mist", "Carbon", "Ice", "Porcelain", "Sand", "Midnight"],
  personal: ["Cream", "Sage", "Linen", "Paper", "Sand", "Blush", "Butter", "Mint", "Lilac", "Peach", "Stone", "Sky", "Espresso"],
};

const HEROES: HeroLayout[] = ["split", "center", "editorial", "bold", "card"];
const NAVS: NavStyle[] = ["bar", "floating", "minimal", "side"];
const CARDS: CardStyle[] = ["outline", "soft", "shadow", "flat"];
const SKILLS: SkillsLayout[] = ["chips", "bars", "grid"];
const HEADINGS: HeadingStyle[] = ["numbered", "line", "plain"];
const DENSITIES: Density[] = ["comfortable", "spacious", "compact"];
const RADII = [0, 4, 8, 12, 16, 22, 28];
const WIDTHS = [1040, 1120, 980, 1200, 1080];

const PROJECT_LAYOUTS: Record<CategoryId, ProjectsLayout[]> = {
  developer: ["list", "grid", "featured"],
  designer: ["featured", "grid", "masonry"],
  student: ["grid", "list", "featured"],
  photographer: ["masonry", "featured", "grid"],
  freelancer: ["grid", "featured", "list"],
  artist: ["masonry", "grid", "featured"],
  business: ["featured", "grid", "list"],
  personal: ["list", "grid", "masonry"],
};

const HERO_DESC: Record<HeroLayout, string> = {
  split: "Split hero with a portrait",
  center: "Centered, calm introduction",
  editorial: "Editorial oversized headline",
  bold: "Big, bold left-aligned type",
  card: "Framed hero card",
};

const NAV_DESC: Record<NavStyle, string> = {
  bar: "sticky top bar",
  floating: "floating pill nav",
  minimal: "minimal nav",
  side: "fixed side navigation",
};

export const TEMPLATES: Template[] = CATEGORIES.flatMap((cat, ci) =>
  NAMES[cat.id].map((name, i): Template => {
    const pal = PALETTES.find((p) => p.name === PALETTE_POOL[cat.id][i]) ?? PALETTES[0];
    const pairOffset = [5, 1, 8, 3, 11, 6, 0, 9][ci];
    const [hf, bf] = FONT_PAIRS[(pairOffset + i * 7) % FONT_PAIRS.length];
    const hero = HEROES[(i + ci) % HEROES.length];
    const nav = NAVS[(i * 3 + ci) % NAVS.length];
    const projectsPool = PROJECT_LAYOUTS[cat.id];
    const design: Design = {
      bg: pal.bg,
      fg: pal.fg,
      accent: pal.accent,
      headingFont: hf,
      bodyFont: bf,
      radius: RADII[(i * 3 + ci) % RADII.length],
      hero,
      nav,
      card: CARDS[(i * 2 + ci) % CARDS.length],
      projects: projectsPool[i % projectsPool.length],
      skills: SKILLS[(i + ci) % SKILLS.length],
      headingStyle: HEADINGS[(i * 2 + ci) % HEADINGS.length],
      density: DENSITIES[(i + ci * 2) % DENSITIES.length],
      width: WIDTHS[(i + ci) % WIDTHS.length],
      uppercaseLabels: i % 3 !== 1,
      animations: true,
    };
    return {
      id: `${cat.id}-${i + 1}`,
      name,
      category: cat.id,
      description: `${HERO_DESC[hero]}, ${NAV_DESC[nav]}, ${hf} headings in a ${pal.name.toLowerCase()} palette.`,
      design,
    };
  }),
);

export const getTemplate = (id: string) => TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
