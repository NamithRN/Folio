import { useRef, useState, type ReactNode } from "react";
import { Icon } from "../Icon";
import { fileToDataUrl } from "../../lib/store";
import type { FieldDef } from "../../data/sections";

export const inputCls =
  "w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-[14px] text-ink placeholder:text-black/30 outline-none transition focus:border-black/40 focus:ring-4 focus:ring-black/5";

export function Label({ children }: { children: ReactNode }) {
  return <span className="mb-1.5 block text-[12px] font-medium text-black/55">{children}</span>;
}

export function TextInput({
  label,
  value,
  onChange,
  placeholder,
  area,
  rows = 4,
  type = "text",
  mono,
}: {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  area?: boolean;
  rows?: number;
  type?: string;
  mono?: boolean;
}) {
  return (
    <label className="block">
      {label && <Label>{label}</Label>}
      {area ? (
        <textarea
          className={`${inputCls} resize-y leading-relaxed ${mono ? "font-mono text-[12.5px]" : ""}`}
          rows={rows}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={!mono}
        />
      ) : (
        <input className={inputCls} type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

export function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const isData = value.startsWith("data:");
  const pick = async (f?: File) => {
    if (!f) return;
    setBusy(true);
    setErr("");
    try {
      onChange(await fileToDataUrl(f));
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div>
      <Label>{label}</Label>
      <div className="flex gap-2">
        <div className="relative h-[38px] w-[38px] shrink-0 overflow-hidden rounded-lg border border-black/10 bg-[repeating-conic-gradient(#f3f1ee_0%_25%,#fff_0%_50%)] bg-[length:10px_10px]">
          {value && <img src={value} alt="" className="h-full w-full object-cover" />}
        </div>
        <input
          className={inputCls}
          value={isData ? "Uploaded image" : value}
          readOnly={isData}
          placeholder="Paste image URL…"
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          type="button"
          onClick={() => ref.current?.click()}
          className="flex h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-black/10 bg-white px-3 text-[13px] font-medium transition hover:border-black/30"
        >
          <Icon name="upload" size={15} />
          {busy ? "…" : "Upload"}
        </button>
        {value && (
          <button
            type="button"
            aria-label="Remove image"
            onClick={() => onChange("")}
            className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-lg border border-black/10 bg-white text-black/50 transition hover:border-black/30 hover:text-black"
          >
            <Icon name="close" size={15} />
          </button>
        )}
        <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files?.[0])} />
      </div>
      {err && <p className="mt-1 text-[12px] text-red-600">{err}</p>}
    </div>
  );
}

export function FieldRenderer({ def, value, onChange }: { def: FieldDef; value: string | number | undefined; onChange: (v: string | number) => void }) {
  const v = value === undefined ? "" : String(value);
  switch (def.kind) {
    case "area":
      return <TextInput label={def.label} value={v} onChange={onChange} placeholder={def.placeholder} area rows={4} />;
    case "image":
      return <ImageField label={def.label} value={v} onChange={onChange} />;
    case "number":
      return (
        <label className="block">
          <Label>
            {def.label} <span className="ml-1 font-mono text-black/35">{v || 0}</span>
          </Label>
          <input
            type="range"
            min={0}
            max={100}
            value={Number(v) || 0}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full"
          />
        </label>
      );
    default:
      return <TextInput label={def.label} value={v} onChange={onChange} placeholder={def.placeholder} />;
  }
}

export function Toggle({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label?: string; hint?: string }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3">
      {label && (
        <span>
          <span className="block text-[13.5px] font-medium">{label}</span>
          {hint && <span className="block text-[12px] text-black/45">{hint}</span>}
        </span>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label ?? "toggle"}
        onClick={() => onChange(!checked)}
        className={`relative h-[22px] w-[38px] shrink-0 rounded-full transition ${checked ? "bg-ink" : "bg-black/15"}`}
      >
        <span className={`absolute top-[3px] h-4 w-4 rounded-full bg-white shadow transition-all ${checked ? "left-[19px]" : "left-[3px]"}`} />
      </button>
    </label>
  );
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            className={`rounded-lg border px-3 py-1.5 text-[13px] font-medium transition ${
              value === o.value ? "border-ink bg-ink text-white" : "border-black/10 bg-white text-black/65 hover:border-black/30"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <div className="flex items-center gap-2 rounded-lg border border-black/10 bg-white p-1.5 pr-2.5">
        <input
          type="color"
          value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#000000"}
          onChange={(e) => onChange(e.target.value)}
          className="h-7 w-7 shrink-0 cursor-pointer rounded-md border-0 bg-transparent p-0"
        />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full min-w-0 bg-transparent font-mono text-[12.5px] uppercase outline-none"
          spellCheck={false}
        />
      </div>
    </label>
  );
}

export function IconBtn({
  icon,
  label,
  onClick,
  disabled,
  danger,
  size = 15,
}: {
  icon: string;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  danger?: boolean;
  size?: number;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-black/50 transition disabled:opacity-25 ${
        danger ? "hover:bg-red-50 hover:text-red-600" : "hover:bg-black/5 hover:text-black"
      }`}
    >
      <Icon name={icon} size={size} />
    </button>
  );
}

export function Group({ title, children, hint }: { title: string; children: ReactNode; hint?: string }) {
  return (
    <section className="border-b border-black/[0.07] px-5 py-5 last:border-0">
      <h3 className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-black/40">{title}</h3>
      {hint && <p className="mb-3 text-[12.5px] text-black/45">{hint}</p>}
      <div className={`space-y-4 ${hint ? "" : "mt-3"}`}>{children}</div>
    </section>
  );
}
