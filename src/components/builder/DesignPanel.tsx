import type { Dispatch, SetStateAction } from "react";
import type { Design, Project } from "../../types";
import { FONTS, PALETTES } from "../../data/palettes";
import { ColorField, Group, Label, Segmented, Toggle, inputCls } from "./ui";

interface Props {
  project: Project;
  setProject: Dispatch<SetStateAction<Project>>;
}

const FontSelect = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
  <label className="block">
    <Label>{label}</Label>
    <select className={inputCls} value={value} onChange={(e) => onChange(e.target.value)} style={{ fontFamily: `'${value}'` }}>
      {FONTS.map((f) => (
        <option key={f.name} value={f.name}>
          {f.name}
        </option>
      ))}
    </select>
  </label>
);

export function DesignPanel({ project, setProject }: Props) {
  const d = project.design;
  const set = <K extends keyof Design>(k: K, v: Design[K]) => setProject((cur) => ({ ...cur, design: { ...cur.design, [k]: v } }));

  return (
    <div>
      <Group title="Palette" hint="Pick a preset, or fine-tune the three colors below.">
        <div className="grid grid-cols-6 gap-2">
          {PALETTES.map((p) => {
            const active = p.bg === d.bg && p.fg === d.fg && p.accent === d.accent;
            return (
              <button
                key={p.name}
                title={p.name}
                aria-label={`${p.name} palette`}
                onClick={() => setProject((cur) => ({ ...cur, design: { ...cur.design, bg: p.bg, fg: p.fg, accent: p.accent } }))}
                className={`relative aspect-square overflow-hidden rounded-xl border transition ${active ? "border-ink ring-2 ring-ink/20" : "border-black/10 hover:border-black/40"}`}
                style={{ background: p.bg }}
              >
                <span className="absolute left-1.5 top-1.5 h-2.5 w-5 rounded-full" style={{ background: p.fg }} />
                <span className="absolute bottom-1.5 right-1.5 h-3.5 w-3.5 rounded-full" style={{ background: p.accent }} />
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-3 gap-2">
          <ColorField label="Background" value={d.bg} onChange={(v) => set("bg", v)} />
          <ColorField label="Text" value={d.fg} onChange={(v) => set("fg", v)} />
          <ColorField label="Accent" value={d.accent} onChange={(v) => set("accent", v)} />
        </div>
      </Group>

      <Group title="Typography">
        <FontSelect label="Headings" value={d.headingFont} onChange={(v) => set("headingFont", v)} />
        <FontSelect label="Body text" value={d.bodyFont} onChange={(v) => set("bodyFont", v)} />
        <Toggle checked={d.uppercaseLabels} onChange={(v) => set("uppercaseLabels", v)} label="Uppercase labels" hint="Small mono labels like dates and categories" />
      </Group>

      <Group title="Layout">
        <Segmented
          label="Hero"
          value={d.hero}
          onChange={(v) => set("hero", v)}
          options={[
            { value: "split", label: "Split" },
            { value: "center", label: "Centered" },
            { value: "editorial", label: "Editorial" },
            { value: "bold", label: "Bold" },
            { value: "card", label: "Card" },
          ]}
        />
        <Segmented
          label="Navigation"
          value={d.nav}
          onChange={(v) => set("nav", v)}
          options={[
            { value: "bar", label: "Top bar" },
            { value: "floating", label: "Floating" },
            { value: "minimal", label: "Minimal" },
            { value: "side", label: "Sidebar" },
          ]}
        />
        <Segmented
          label="Projects"
          value={d.projects}
          onChange={(v) => set("projects", v)}
          options={[
            { value: "grid", label: "Grid" },
            { value: "featured", label: "Featured" },
            { value: "masonry", label: "Masonry" },
            { value: "list", label: "List" },
          ]}
        />
        <Segmented
          label="Skills"
          value={d.skills}
          onChange={(v) => set("skills", v)}
          options={[
            { value: "chips", label: "Chips" },
            { value: "bars", label: "Bars" },
            { value: "grid", label: "Cards" },
          ]}
        />
        <Segmented
          label="Section headings"
          value={d.headingStyle}
          onChange={(v) => set("headingStyle", v)}
          options={[
            { value: "numbered", label: "Numbered" },
            { value: "line", label: "Underlined" },
            { value: "plain", label: "Plain" },
          ]}
        />
      </Group>

      <Group title="Shape & spacing">
        <Segmented
          label="Cards"
          value={d.card}
          onChange={(v) => set("card", v)}
          options={[
            { value: "outline", label: "Outline" },
            { value: "soft", label: "Soft" },
            { value: "shadow", label: "Shadow" },
            { value: "flat", label: "Flat" },
          ]}
        />
        <Segmented
          label="Spacing"
          value={d.density}
          onChange={(v) => set("density", v)}
          options={[
            { value: "compact", label: "Compact" },
            { value: "comfortable", label: "Comfortable" },
            { value: "spacious", label: "Spacious" },
          ]}
        />
        <label className="block">
          <Label>
            Corner radius <span className="ml-1 font-mono text-black/35">{d.radius}px</span>
          </Label>
          <input type="range" min={0} max={32} value={d.radius} onChange={(e) => set("radius", Number(e.target.value))} className="w-full" />
        </label>
        <label className="block">
          <Label>
            Content width <span className="ml-1 font-mono text-black/35">{d.width}px</span>
          </Label>
          <input type="range" min={880} max={1360} step={20} value={d.width} onChange={(e) => set("width", Number(e.target.value))} className="w-full" />
        </label>
        <Toggle checked={d.animations} onChange={(v) => set("animations", v)} label="Scroll animations" hint="Gentle reveal effects in the exported site" />
      </Group>
    </div>
  );
}
