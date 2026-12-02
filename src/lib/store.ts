import type { CategoryId, Project, Settings } from "../types";
import { getTemplate } from "../data/templates";
import { buildSample } from "../data/samples";
import { onColor } from "./generate";

const KEY = "folio:project:v1";

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 1)
    .map((w) => Array.from(w)[0]?.toUpperCase())
    .join("") || "F";

export const defaultSettings = (name: string, tagline: string, accent: string, fg: string): Settings => ({
  siteTitle: "",
  description: tagline,
  lang: "en",
  brand: "",
  favicon: { text: initialsOf(name), bg: accent === fg ? fg : accent, color: onColor(accent === fg ? fg : accent), shape: "rounded" },
  customCss: "",
  customHead: "",
  showBranding: true,
  backToTop: true,
});

export const makeProject = (templateId: string): Project => {
  const t = getTemplate(templateId);
  const sample = buildSample(t.category as CategoryId);
  return {
    templateId: t.id,
    category: t.category,
    profile: sample.profile,
    sections: sample.sections,
    design: { ...t.design },
    settings: defaultSettings(sample.profile.name, sample.profile.tagline, t.design.accent, t.design.fg),
  };
};

export const loadProject = (): Project | null => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Project;
    if (!p.sections || !p.design || !p.profile || !p.settings) return null;
    return p;
  } catch {
    return null;
  }
};

export const saveProject = (p: Project) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage might be full when large images are embedded */
  }
};

export const clearProject = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
};

export const downloadFile = (name: string, content: string, type = "text/html") => {
  const blob = new Blob([content], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
};

/** Resize an uploaded image and return a compact data URL */
export const fileToDataUrl = (file: File, max = 1200, quality = 0.82): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Not a valid image"));
      img.onload = () => {
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas unavailable"));
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
