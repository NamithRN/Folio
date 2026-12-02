import { useState, type Dispatch, type SetStateAction } from "react";
import type { Item, Project, Section, SectionType } from "../../types";
import { SECTION_DEFS, SECTION_ORDER, createSection, newItem, uid } from "../../data/sections";
import { Icon } from "../Icon";
import { FieldRenderer, IconBtn, TextInput } from "./ui";

interface Props {
  project: Project;
  setProject: Dispatch<SetStateAction<Project>>;
  onFocusSection: (id: string) => void;
  onGoProfile: () => void;
  onToast: (m: string) => void;
}

const move = <T,>(arr: T[], from: number, to: number) => {
  if (to < 0 || to >= arr.length || from === to) return arr;
  const next = arr.slice();
  const [x] = next.splice(from, 1);
  next.splice(to, 0, x);
  return next;
};

/* ----- item editor ----- */
function ItemEditor({
  section,
  item,
  index,
  total,
  onChange,
  onMove,
  onRemove,
  onDuplicate,
}: {
  section: Section;
  item: Item;
  index: number;
  total: number;
  onChange: (patch: Partial<Item>) => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
  onDuplicate: () => void;
}) {
  const def = SECTION_DEFS[section.type];
  const [open, setOpen] = useState(false);
  const label = item.title || item.text?.slice(0, 40) || `${def.itemLabel} ${index + 1}`;
  return (
    <div className="rounded-xl border border-black/10 bg-white">
      <div className="flex items-center gap-1 pl-3 pr-1">
        <button type="button" onClick={() => setOpen((o) => !o)} className="flex min-w-0 flex-1 items-center gap-2 py-2.5 text-left" aria-expanded={open}>
          <Icon name="chevron" size={14} className={`shrink-0 text-black/40 transition ${open ? "" : "-rotate-90"}`} />
          <span className="truncate text-[13.5px] font-medium">{label}</span>
        </button>
        <IconBtn icon="up" label="Move up" onClick={() => onMove(-1)} disabled={index === 0} size={14} />
        <IconBtn icon="down" label="Move down" onClick={() => onMove(1)} disabled={index === total - 1} size={14} />
        <IconBtn icon="copyDup" label="Duplicate" onClick={onDuplicate} size={14} />
        <IconBtn icon="trash" label="Remove" onClick={onRemove} danger size={14} />
      </div>
      {open && (
        <div className="space-y-3.5 border-t border-black/[0.07] p-3.5">
          {(def.itemFields ?? []).map((f) => (
            <FieldRenderer
              key={f.key}
              def={f}
              value={item[f.key as keyof Item] as string | number | undefined}
              onChange={(v) => onChange({ [f.key]: v } as Partial<Item>)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ----- section editor ----- */
function SectionEditor({
  section,
  onChange,
  onGoProfile,
}: {
  section: Section;
  onChange: (fn: (s: Section) => Section) => void;
  onGoProfile: () => void;
}) {
  const def = SECTION_DEFS[section.type];
  const setField = (k: string, v: string) => onChange((s) => ({ ...s, fields: { ...s.fields, [k]: v } }));
  const setItems = (fn: (items: Item[]) => Item[]) => onChange((s) => ({ ...s, items: fn(s.items) }));

  return (
    <div className="space-y-4 border-t border-black/[0.07] bg-[#f7f5f2] p-4">
      {section.type === "hero" && (
        <p className="rounded-lg bg-white p-3 text-[12.5px] leading-relaxed text-black/55">
          Your name, role, tagline and portrait live in{" "}
          <button className="font-medium text-ink underline underline-offset-2" onClick={onGoProfile}>
            Profile
          </button>
          .
        </p>
      )}
      {section.type !== "hero" && (
        <>
          <TextInput label="Section title" value={section.title} onChange={(v) => onChange((s) => ({ ...s, title: v }))} />
          <TextInput label="Subtitle (optional)" value={section.fields.subtitle ?? ""} onChange={(v) => setField("subtitle", v)} placeholder="A short line under the title" />
        </>
      )}
      {def.fields.map((f) => (
        <FieldRenderer key={f.key} def={f} value={section.fields[f.key]} onChange={(v) => setField(f.key, String(v))} />
      ))}

      {def.itemFields && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-black/40">
              {def.itemLabel}s · {section.items.length}
            </span>
          </div>
          {section.items.map((it, i) => (
            <ItemEditor
              key={it.id}
              section={section}
              item={it}
              index={i}
              total={section.items.length}
              onChange={(patch) => setItems((items) => items.map((x) => (x.id === it.id ? { ...x, ...patch } : x)))}
              onMove={(dir) => setItems((items) => move(items, i, i + dir))}
              onRemove={() => setItems((items) => items.filter((x) => x.id !== it.id))}
              onDuplicate={() =>
                setItems((items) => {
                  const next = items.slice();
                  next.splice(i + 1, 0, { ...it, id: uid() });
                  return next;
                })
              }
            />
          ))}
          <button
            type="button"
            onClick={() => setItems((items) => [...items, newItem(section.type)])}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-black/20 bg-white/60 py-2.5 text-[13px] font-medium text-black/60 transition hover:border-black/40 hover:text-black"
          >
            <Icon name="plus" size={15} /> Add {def.itemLabel?.toLowerCase()}
          </button>
        </div>
      )}
    </div>
  );
}

/* ----- panel ----- */
export function SectionsPanel({ project, setProject, onFocusSection, onGoProfile, onToast }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [overIdx, setOverIdx] = useState<number | null>(null);

  const sections = project.sections;
  const setSections = (fn: (s: Section[]) => Section[]) => setProject((cur) => ({ ...cur, sections: fn(cur.sections) }));
  const patch = (id: string, fn: (s: Section) => Section) => setSections((ss) => ss.map((s) => (s.id === id ? fn(s) : s)));

  const add = (type: SectionType) => {
    const sec = createSection(type);
    if (type === "contact") sec.fields.email = project.profile.email;
    setSections((ss) => [...ss, sec]);
    setAdding(false);
    setOpenId(sec.id);
    onToast(`${SECTION_DEFS[type].label} added`);
    setTimeout(() => onFocusSection(sec.id), 400);
  };

  const remove = (s: Section) => {
    if (!window.confirm(`Remove “${SECTION_DEFS[s.type].label}” and its content?`)) return;
    setSections((ss) => ss.filter((x) => x.id !== s.id));
    onToast("Section removed");
  };

  return (
    <div className="px-4 py-5">
      <div className="mb-3 flex items-center justify-between px-1">
        <p className="text-[12.5px] text-black/50">Drag, or use the arrows, to reorder.</p>
        <span className="font-mono text-[12px] text-black/35">{sections.filter((s) => s.enabled).length} visible</span>
      </div>

      <ul className="space-y-2">
        {sections.map((s, i) => {
          const def = SECTION_DEFS[s.type];
          const open = openId === s.id;
          return (
            <li
              key={s.id}
              draggable
              onDragStart={(e) => {
                setDragIdx(i);
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", String(i));
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setOverIdx(i);
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (dragIdx !== null) setSections((ss) => move(ss, dragIdx, i));
                setDragIdx(null);
                setOverIdx(null);
              }}
              onDragEnd={() => {
                setDragIdx(null);
                setOverIdx(null);
              }}
              className={`overflow-hidden rounded-2xl border bg-white transition ${
                overIdx === i && dragIdx !== null && dragIdx !== i ? "border-flame shadow-[0_0_0_3px_rgba(255,90,44,.15)]" : "border-black/10"
              } ${dragIdx === i ? "opacity-40" : ""} ${s.enabled ? "" : "bg-black/[0.02]"}`}
            >
              <div className="flex items-center gap-0.5 pl-1.5 pr-1">
                <span className="hidden h-8 w-6 cursor-grab items-center justify-center text-black/30 active:cursor-grabbing sm:flex" aria-hidden>
                  <Icon name="drag" size={16} stroke={2.4} />
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOpenId(open ? null : s.id);
                    if (!open) onFocusSection(s.id);
                  }}
                  aria-expanded={open}
                  className="flex min-w-0 flex-1 items-center gap-2.5 py-3 pl-2 text-left"
                >
                  <span className="text-[17px]" aria-hidden>
                    {def.emoji}
                  </span>
                  <span className="min-w-0">
                    <span className={`block truncate text-[14px] font-medium ${s.enabled ? "" : "text-black/40 line-through"}`}>{def.label}</span>
                    <span className="block truncate text-[12px] text-black/40">{s.type === "hero" ? "Home" : s.title || "Untitled"}</span>
                  </span>
                </button>
                <IconBtn icon="up" label="Move up" onClick={() => setSections((ss) => move(ss, i, i - 1))} disabled={i === 0} />
                <IconBtn icon="down" label="Move down" onClick={() => setSections((ss) => move(ss, i, i + 1))} disabled={i === sections.length - 1} />
                <IconBtn icon={s.enabled ? "eye" : "eyeOff"} label={s.enabled ? "Hide section" : "Show section"} onClick={() => patch(s.id, (x) => ({ ...x, enabled: !x.enabled }))} />
                <IconBtn icon="trash" label="Remove section" onClick={() => remove(s)} danger />
              </div>
              {open && <SectionEditor section={s} onChange={(fn) => patch(s.id, fn)} onGoProfile={onGoProfile} />}
            </li>
          );
        })}
      </ul>

      {sections.length === 0 && <p className="rounded-2xl border border-dashed border-black/15 p-8 text-center text-[13.5px] text-black/45">No sections yet. Add your first one below.</p>}

      <button
        onClick={() => setAdding((a) => !a)}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-ink py-3 text-[14px] font-medium text-white transition hover:bg-black/80"
      >
        <Icon name={adding ? "close" : "plus"} size={16} /> {adding ? "Close" : "Add section"}
      </button>

      {adding && (
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SECTION_ORDER.map((type) => {
            const def = SECTION_DEFS[type];
            const exists = def.unique && sections.some((s) => s.type === type);
            return (
              <button
                key={type}
                disabled={exists}
                onClick={() => add(type)}
                className="flex items-start gap-3 rounded-xl border border-black/10 bg-white p-3 text-left transition hover:border-black/40 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span className="text-xl" aria-hidden>
                  {def.emoji}
                </span>
                <span>
                  <span className="block text-[13.5px] font-medium">{def.label}</span>
                  <span className="block text-[12px] leading-snug text-black/45">{exists ? "Already added" : def.desc}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      <p className="mt-6 rounded-2xl bg-black/[0.03] p-4 text-[12.5px] leading-relaxed text-black/50">
        Everything — styles, scripts, even uploaded images — is bundled into one <span className="font-mono text-black/70">index.html</span>.
      </p>
    </div>
  );
}
