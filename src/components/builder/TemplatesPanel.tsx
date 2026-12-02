import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import type { CategoryId, Project } from "../../types";
import { TEMPLATES } from "../../data/templates";
import { CATEGORIES } from "../../data/samples";
import { TemplateThumb } from "../TemplateThumb";

interface Props {
  project: Project;
  setProject: Dispatch<SetStateAction<Project>>;
  onToast: (m: string) => void;
}

export function TemplatesPanel({ project, setProject, onToast }: Props) {
  const [cat, setCat] = useState<CategoryId | "all">(project.category);
  const list = useMemo(() => TEMPLATES.filter((t) => cat === "all" || t.category === cat), [cat]);

  const apply = (id: string) => {
    const t = TEMPLATES.find((x) => x.id === id);
    if (!t) return;
    setProject((cur) => ({ ...cur, templateId: t.id, category: t.category, design: { ...t.design } }));
    onToast(`Applied “${t.name}” — your content is untouched`);
  };

  return (
    <div className="px-5 py-5">
      <p className="mb-4 text-[12.5px] leading-relaxed text-black/50">
        {TEMPLATES.length} templates. Switching a template only changes the look — your content stays exactly as it is.
      </p>
      <div className="no-scrollbar -mx-5 mb-4 flex gap-1.5 overflow-x-auto px-5 pb-1">
        {[{ id: "all", label: "All" }, ...CATEGORIES.map((c) => ({ id: c.id, label: c.short }))].map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id as CategoryId | "all")}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition ${
              cat === c.id ? "border-ink bg-ink text-white" : "border-black/10 bg-white text-black/60 hover:border-black/30"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {list.map((t) => {
          const active = t.id === project.templateId;
          return (
            <button key={t.id} onClick={() => apply(t.id)} className="group text-left">
              <div className={`rounded-xl p-0.5 transition ${active ? "ring-2 ring-ink" : "ring-0 group-hover:ring-2 group-hover:ring-black/15"}`}>
                <TemplateThumb design={t.design} />
              </div>
              <div className="mt-1.5 flex items-center justify-between px-0.5">
                <span className="truncate text-[13px] font-medium">{t.name}</span>
                {active && <span className="text-[11px] font-medium text-flame">Active</span>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
