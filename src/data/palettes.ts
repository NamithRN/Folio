export interface Palette {
  name: string;
  bg: string;
  fg: string;
  accent: string;
}

export const PALETTES: Palette[] = [
  { name: "Paper", bg: "#fbfaf8", fg: "#111111", accent: "#ff5a2c" },
  { name: "Snow", bg: "#ffffff", fg: "#0a0a0a", accent: "#2f5bff" },
  { name: "Cream", bg: "#f6f1e7", fg: "#1f1b16", accent: "#c2410c" },
  { name: "Mist", bg: "#f4f6f8", fg: "#0f172a", accent: "#0ea5e9" },
  { name: "Sage", bg: "#f2f5ef", fg: "#1c2a1f", accent: "#3f8f4f" },
  { name: "Blush", bg: "#fdf3f2", fg: "#2a1517", accent: "#e11d48" },
  { name: "Lilac", bg: "#f6f3fd", fg: "#1d1533", accent: "#7c3aed" },
  { name: "Butter", bg: "#fffbea", fg: "#221c05", accent: "#d97706" },
  { name: "Ice", bg: "#f0f8ff", fg: "#0c1f33", accent: "#0369a1" },
  { name: "Sand", bg: "#f3ede4", fg: "#2b2118", accent: "#9a5b2e" },
  { name: "Mint", bg: "#effaf5", fg: "#0b2a20", accent: "#059669" },
  { name: "Peach", bg: "#fff4ec", fg: "#2d1608", accent: "#f97316" },
  { name: "Stone", bg: "#efeeec", fg: "#171717", accent: "#171717" },
  { name: "Lemon", bg: "#fcfde9", fg: "#1a1d05", accent: "#65a30d" },
  { name: "Rose", bg: "#fff1f5", fg: "#3b0a1c", accent: "#db2777" },
  { name: "Sky", bg: "#eef6ff", fg: "#10213a", accent: "#2563eb" },
  { name: "Ink", bg: "#0e0e10", fg: "#f4f4f5", accent: "#a3e635" },
  { name: "Midnight", bg: "#0b1020", fg: "#e8ecf8", accent: "#6ea8ff" },
  { name: "Carbon", bg: "#141414", fg: "#f2f2f2", accent: "#ff5a2c" },
  { name: "Forest", bg: "#0f1a14", fg: "#e9f3ec", accent: "#4ade80" },
  { name: "Plum", bg: "#1a1022", fg: "#f4eafc", accent: "#e879f9" },
  { name: "Espresso", bg: "#1c1612", fg: "#f5ede4", accent: "#f4a259" },
  { name: "Slate", bg: "#111827", fg: "#f3f4f6", accent: "#38bdf8" },
  { name: "Noir", bg: "#050505", fg: "#fafafa", accent: "#fafafa" },
  { name: "Porcelain", bg: "#fafafa", fg: "#18181b", accent: "#52525b" },
  { name: "Coral", bg: "#fff6f3", fg: "#2b1410", accent: "#ef4444" },
  { name: "Teal", bg: "#f0fafa", fg: "#082f2f", accent: "#0d9488" },
  { name: "Indigo", bg: "#f5f5ff", fg: "#14134d", accent: "#4f46e5" },
  { name: "Linen", bg: "#f8f5f0", fg: "#2a2622", accent: "#b45309" },
  { name: "Cobalt", bg: "#ffffff", fg: "#0b1b3f", accent: "#1d4ed8" },
];

export interface FontDef {
  name: string;
  stack: string;
}

export const FONTS: FontDef[] = [
  { name: "Inter", stack: "'Inter',system-ui,sans-serif" },
  { name: "DM Sans", stack: "'DM Sans',system-ui,sans-serif" },
  { name: "Manrope", stack: "'Manrope',system-ui,sans-serif" },
  { name: "Space Grotesk", stack: "'Space Grotesk',system-ui,sans-serif" },
  { name: "Plus Jakarta Sans", stack: "'Plus Jakarta Sans',system-ui,sans-serif" },
  { name: "Outfit", stack: "'Outfit',system-ui,sans-serif" },
  { name: "Sora", stack: "'Sora',system-ui,sans-serif" },
  { name: "Syne", stack: "'Syne',system-ui,sans-serif" },
  { name: "Bricolage Grotesque", stack: "'Bricolage Grotesque',system-ui,sans-serif" },
  { name: "Work Sans", stack: "'Work Sans',system-ui,sans-serif" },
  { name: "Archivo", stack: "'Archivo',system-ui,sans-serif" },
  { name: "Poppins", stack: "'Poppins',system-ui,sans-serif" },
  { name: "Playfair Display", stack: "'Playfair Display',Georgia,serif" },
  { name: "Fraunces", stack: "'Fraunces',Georgia,serif" },
  { name: "Instrument Serif", stack: "'Instrument Serif',Georgia,serif" },
  { name: "Cormorant Garamond", stack: "'Cormorant Garamond',Georgia,serif" },
  { name: "Lora", stack: "'Lora',Georgia,serif" },
  { name: "DM Serif Display", stack: "'DM Serif Display',Georgia,serif" },
  { name: "JetBrains Mono", stack: "'JetBrains Mono',ui-monospace,monospace" },
  { name: "Space Mono", stack: "'Space Mono',ui-monospace,monospace" },
  { name: "IBM Plex Mono", stack: "'IBM Plex Mono',ui-monospace,monospace" },
];

export const fontStack = (name: string) =>
  FONTS.find((f) => f.name === name)?.stack ?? `'${name}',system-ui,sans-serif`;

/** [heading, body] pairs used by templates */
export const FONT_PAIRS: [string, string][] = [
  ["Space Grotesk", "Inter"],
  ["Instrument Serif", "Inter"],
  ["Syne", "DM Sans"],
  ["Playfair Display", "Work Sans"],
  ["Bricolage Grotesque", "Manrope"],
  ["JetBrains Mono", "Inter"],
  ["Fraunces", "DM Sans"],
  ["Outfit", "Outfit"],
  ["Sora", "Inter"],
  ["DM Serif Display", "Plus Jakarta Sans"],
  ["Cormorant Garamond", "Manrope"],
  ["Archivo", "Archivo"],
  ["Space Mono", "DM Sans"],
  ["Plus Jakarta Sans", "Plus Jakarta Sans"],
  ["Lora", "Inter"],
  ["IBM Plex Mono", "IBM Plex Mono"],
  ["Poppins", "Poppins"],
  ["Manrope", "Manrope"],
];

export const googleFontsHref = (names: string[]) => {
  const uniq = Array.from(new Set(names));
  const fam = uniq
    .map((n) => {
      const serifDisplay = ["DM Serif Display", "Instrument Serif"].includes(n);
      const w = serifDisplay ? "" : n === "Space Mono" ? ":wght@400;700" : ":wght@400;500;600;700";
      return `family=${encodeURIComponent(n).replace(/%20/g, "+")}${w}`;
    })
    .join("&");
  return `https://fonts.googleapis.com/css2?${fam}&display=swap`;
};
