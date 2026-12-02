import { useEffect, useMemo, useState } from "react";
import type { Template } from "../types";
import { generateHtml } from "../lib/generate";
import { makeProject } from "../lib/store";
import { CATEGORIES } from "../data/samples";
import { Icon } from "./Icon";
import { PreviewFrame, type Device } from "./PreviewFrame";

interface Props {
  template: Template;
  onClose: () => void;
  onUse: (id: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function PreviewModal({ template, onClose, onUse, onPrev, onNext }: Props) {
  const [device, setDevice] = useState<Device>("desktop");
  const html = useMemo(() => generateHtml(makeProject(template.id), { preview: true }), [template.id]);
  const cat = CATEGORIES.find((c) => c.id === template.category);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#ebe8e3]" role="dialog" aria-modal="true" aria-label={`${template.name} preview`}>
      <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-black/10 bg-white px-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <button onClick={onClose} aria-label="Close preview" className="flex h-9 w-9 items-center justify-center rounded-lg transition hover:bg-black/5">
            <Icon name="close" size={18} />
          </button>
          <div className="min-w-0">
            <div className="truncate text-[14px] font-semibold leading-tight">{template.name}</div>
            <div className="truncate text-[12px] leading-tight text-black/45">{cat?.label} template</div>
          </div>
        </div>
        <div className="hidden items-center gap-1 rounded-xl bg-black/[0.05] p-1 sm:flex">
          {(["desktop", "tablet", "mobile"] as Device[]).map((d) => (
            <button
              key={d}
              onClick={() => setDevice(d)}
              aria-label={`${d} preview`}
              className={`flex h-8 w-9 items-center justify-center rounded-lg transition ${device === d ? "bg-white shadow-sm" : "text-black/45 hover:text-black"}`}
            >
              <Icon name={d} size={16} />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {onPrev && (
            <button onClick={onPrev} aria-label="Previous template" className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 transition hover:border-black/30">
              <Icon name="back" size={16} />
            </button>
          )}
          {onNext && (
            <button onClick={onNext} aria-label="Next template" className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 transition hover:border-black/30">
              <Icon name="arrow" size={16} />
            </button>
          )}
          <button onClick={() => onUse(template.id)} className="flex h-9 items-center gap-2 rounded-xl bg-ink px-4 text-[13px] font-medium text-white transition hover:bg-black/80">
            Use template <Icon name="arrow" size={15} />
          </button>
        </div>
      </div>
      <div className="min-h-0 flex-1">
        <PreviewFrame html={html} device={device} keepScroll={false} title={`${template.name} template preview`} />
      </div>
    </div>
  );
}
