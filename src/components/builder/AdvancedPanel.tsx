import { useRef, useState, type Dispatch, type SetStateAction } from "react";
import type { CategoryId, Favicon, Project, Settings } from "../../types";
import { CATEGORIES, buildSample } from "../../data/samples";
import { faviconHref, generateHtml, onColor } from "../../lib/generate";
import { downloadFile } from "../../lib/store";
import { Icon } from "../Icon";
import { ColorField, Group, Label, Segmented, TextInput, Toggle, inputCls } from "./ui";

interface Props {
  project: Project;
  setProject: Dispatch<SetStateAction<Project>>;
  onToast: (m: string) => void;
}

export function AdvancedPanel({ project, setProject, onToast }: Props) {
  const s = project.settings;
  const fileRef = useRef<HTMLInputElement>(null);
  const [cat, setCat] = useState<CategoryId>(project.category);
  const set = <K extends keyof Settings>(k: K, v: Settings[K]) => setProject((cur) => ({ ...cur, settings: { ...cur.settings, [k]: v } }));
  const setFav = <K extends keyof Favicon>(k: K, v: Favicon[K]) =>
    setProject((cur) => ({ ...cur, settings: { ...cur.settings, favicon: { ...cur.settings.favicon, [k]: v } } }));

  const exportJson = () => {
    downloadFile("folio-project.json", JSON.stringify(project, null, 2), "application/json");
    onToast("Project exported as JSON");
  };

  const importJson = async (f?: File) => {
    if (!f) return;
    try {
      const p = JSON.parse(await f.text()) as Project;
      if (!p.sections || !p.design || !p.profile || !p.settings) throw new Error("bad");
      setProject(p);
      onToast("Project imported");
    } catch {
      onToast("That file isn't a valid Folio project");
    }
  };

  const copyHtml = async () => {
    try {
      await navigator.clipboard.writeText(generateHtml(project));
      onToast("HTML copied to clipboard");
    } catch {
      onToast("Copy failed — use Download instead");
    }
  };

  const loadSample = () => {
    if (!window.confirm("Replace your profile and all sections with sample content? Your design is kept.")) return;
    const sample = buildSample(cat);
    setProject((cur) => ({ ...cur, category: cat, profile: sample.profile, sections: sample.sections }));
    onToast("Sample content loaded");
  };

  return (
    <div>
      <Group title="Page & SEO">
        <TextInput label="Page title" value={s.siteTitle} onChange={(v) => set("siteTitle", v)} placeholder={`${project.profile.name} — ${project.profile.role}`} />
        <TextInput label="Meta description" area rows={3} value={s.description} onChange={(v) => set("description", v)} />
        <div className="grid grid-cols-2 gap-3">
          <TextInput label="Nav brand text" value={s.brand} onChange={(v) => set("brand", v)} placeholder={project.profile.name} />
          <TextInput label="Language code" value={s.lang} onChange={(v) => set("lang", v)} placeholder="en" />
        </div>
      </Group>

      <Group title="Custom favicon" hint="Generated as an inline SVG — no extra files to host.">
        <div className="flex items-center gap-4 rounded-xl border border-black/10 bg-white p-3">
          <img src={faviconHref(s.favicon)} alt="Favicon preview" className="h-12 w-12 rounded-lg" />
          <div className="min-w-0 flex-1">
            <Label>Letter or emoji (max 2)</Label>
            <input
              className={inputCls}
              value={s.favicon.text}
              maxLength={4}
              onChange={(e) => setFav("text", Array.from(e.target.value).slice(0, 2).join(""))}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <ColorField label="Background" value={s.favicon.bg} onChange={(v) => setProject((cur) => ({ ...cur, settings: { ...cur.settings, favicon: { ...cur.settings.favicon, bg: v, color: onColor(v) } } }))} />
          <ColorField label="Letter color" value={s.favicon.color} onChange={(v) => setFav("color", v)} />
        </div>
        <Segmented
          label="Shape"
          value={s.favicon.shape}
          onChange={(v) => setFav("shape", v)}
          options={[
            { value: "rounded", label: "Rounded" },
            { value: "circle", label: "Circle" },
            { value: "square", label: "Square" },
          ]}
        />
      </Group>

      <Group title="Extras">
        <Toggle checked={s.backToTop} onChange={(v) => set("backToTop", v)} label="Back-to-top button" />
        <Toggle checked={s.showBranding} onChange={(v) => set("showBranding", v)} label="“Built with Folio” credit" hint="A tiny footer link. Thank you if you keep it!" />
      </Group>

      <Group title="Custom code" hint="For power users. Applied to the exported page.">
        <TextInput label="Custom CSS" area rows={6} mono value={s.customCss} onChange={(v) => set("customCss", v)} placeholder={".hero h1 { letter-spacing: -0.06em; }"} />
        <TextInput label="Extra <head> HTML (analytics, fonts, meta)" area rows={4} mono value={s.customHead} onChange={(v) => set("customHead", v)} placeholder={'<script defer src="https://…"></script>'} />
      </Group>

      <Group title="Project data">
        <div className="grid grid-cols-2 gap-2">
          <button onClick={exportJson} className="flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-white py-2.5 text-[13px] font-medium transition hover:border-black/30">
            <Icon name="download" size={15} /> Export JSON
          </button>
          <button onClick={() => fileRef.current?.click()} className="flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-white py-2.5 text-[13px] font-medium transition hover:border-black/30">
            <Icon name="upload" size={15} /> Import JSON
          </button>
          <button onClick={copyHtml} className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-white py-2.5 text-[13px] font-medium transition hover:border-black/30">
            <Icon name="copy" size={15} /> Copy HTML source
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => importJson(e.target.files?.[0])} />
        </div>
        <div className="rounded-xl bg-black/[0.03] p-3">
          <Label>Start over with sample content</Label>
          <div className="flex gap-2">
            <select className={inputCls} value={cat} onChange={(e) => setCat(e.target.value as CategoryId)}>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
            <button onClick={loadSample} className="shrink-0 rounded-lg bg-ink px-4 text-[13px] font-medium text-white transition hover:bg-black/80">
              Load
            </button>
          </div>
        </div>
        <p className="text-[12px] leading-relaxed text-black/40">Your work is saved automatically in this browser. Nothing is uploaded anywhere.</p>
      </Group>
    </div>
  );
}
