import { useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from "react";
import type { Project } from "../types";
import { generateHtml } from "../lib/generate";
import { downloadFile, saveProject } from "../lib/store";
import { getTemplate } from "../data/templates";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { PreviewFrame, type Device, type PreviewHandle } from "./PreviewFrame";
import { ProfilePanel } from "./builder/ProfilePanel";
import { SectionsPanel } from "./builder/SectionsPanel";
import { DesignPanel } from "./builder/DesignPanel";
import { TemplatesPanel } from "./builder/TemplatesPanel";
import { AdvancedPanel } from "./builder/AdvancedPanel";

type Tab = "profile" | "sections" | "design" | "templates" | "advanced";

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "sections", label: "Sections", icon: "layers" },
  { id: "profile", label: "Profile", icon: "user" },
  { id: "design", label: "Design", icon: "palette" },
  { id: "templates", label: "Templates", icon: "grid" },
  { id: "advanced", label: "Advanced", icon: "sliders" },
];

interface Props {
  project: Project;
  setProject: Dispatch<SetStateAction<Project>>;
  onExit: () => void;
}

export function Builder({ project, setProject, onExit }: Props) {
  const [tab, setTab] = useState<Tab>("sections");
  const [device, setDevice] = useState<Device>("desktop");
  const [mobileView, setMobileView] = useState<"edit" | "preview">("edit");
  const [toast, setToast] = useState("");
  const preview = useRef<PreviewHandle>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const showToast = (m: string) => {
    setToast(m);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2600);
  };

  // autosave
  useEffect(() => {
    const t = setTimeout(() => saveProject(project), 400);
    return () => clearTimeout(t);
  }, [project]);

  const previewHtml = useMemo(() => generateHtml(project, { preview: true }), [project]);

  const download = () => {
    const slug = project.profile.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "portfolio";
    downloadFile("index.html", generateHtml(project));
    showToast(`Downloaded index.html for ${slug} — drop it on any host`);
  };

  const openTab = () => {
    const url = URL.createObjectURL(new Blob([generateHtml(project)], { type: "text/html" }));
    window.open(url, "_blank");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };

  const tplName = getTemplate(project.templateId).name;

  return (
    <div className="flex h-dvh flex-col bg-paper text-ink">
      {/* top bar */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-black/[0.08] bg-white px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-3">
          <button onClick={onExit} aria-label="Back to home" className="flex items-center gap-2 rounded-lg p-1 transition hover:bg-black/5">
            <Logo size={26} />
          </button>
          <span className="hidden h-5 w-px bg-black/10 sm:block" />
          <span className="hidden truncate text-[13px] text-black/50 sm:block">
            Template · <span className="font-medium text-black/80">{tplName}</span>
          </span>
        </div>

        <div className="hidden items-center gap-1 rounded-xl bg-black/[0.05] p-1 lg:flex">
          {(["desktop", "tablet", "mobile"] as Device[]).map((d) => (
            <button
              key={d}
              onClick={() => setDevice(d)}
              aria-label={`${d} preview`}
              title={d}
              className={`flex h-8 w-9 items-center justify-center rounded-lg transition ${device === d ? "bg-white shadow-sm" : "text-black/45 hover:text-black"}`}
            >
              <Icon name={d} size={16} />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={openTab}
            className="hidden h-9 items-center gap-2 rounded-xl border border-black/10 bg-white px-3 text-[13px] font-medium transition hover:border-black/30 sm:flex"
          >
            <Icon name="external" size={15} /> Open
          </button>
          <button onClick={download} className="flex h-9 items-center gap-2 rounded-xl bg-ink px-4 text-[13px] font-medium text-white transition hover:bg-black/80">
            <Icon name="download" size={15} /> <span>Download</span> <span className="hidden sm:inline">HTML</span>
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* sidebar */}
        <aside
          className={`${mobileView === "edit" ? "flex" : "hidden"} min-h-0 w-full flex-col border-r border-black/[0.08] bg-[#fcfbf9] lg:flex lg:w-[420px] lg:shrink-0`}
        >
          <nav className="no-scrollbar flex shrink-0 gap-1 overflow-x-auto border-b border-black/[0.08] bg-white px-2 py-2" aria-label="Editor sections">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-medium transition ${
                  tab === t.id ? "bg-ink text-white" : "text-black/55 hover:bg-black/5 hover:text-black"
                }`}
              >
                <Icon name={t.icon} size={15} />
                {t.label}
              </button>
            ))}
          </nav>
          <div className="scroll-thin min-h-0 flex-1 overflow-y-auto pb-24 lg:pb-8">
            {tab === "profile" && <ProfilePanel project={project} setProject={setProject} />}
            {tab === "sections" && (
              <SectionsPanel
                project={project}
                setProject={setProject}
                onFocusSection={(id) => preview.current?.scrollToSection(id)}
                onGoProfile={() => setTab("profile")}
                onToast={showToast}
              />
            )}
            {tab === "design" && <DesignPanel project={project} setProject={setProject} />}
            {tab === "templates" && <TemplatesPanel project={project} setProject={setProject} onToast={showToast} />}
            {tab === "advanced" && <AdvancedPanel project={project} setProject={setProject} onToast={showToast} />}
          </div>
        </aside>

        {/* preview */}
        <main className={`${mobileView === "preview" ? "block" : "hidden"} min-w-0 flex-1 bg-[#ebe8e3] lg:block`}>
          <PreviewFrame ref={preview} html={previewHtml} device={device} />
        </main>
      </div>

      {/* mobile switcher */}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center lg:hidden">
        <div className="flex gap-1 rounded-full bg-ink p-1 shadow-xl shadow-black/25">
          {(["edit", "preview"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setMobileView(v)}
              className={`rounded-full px-5 py-2 text-[13px] font-medium capitalize transition ${mobileView === v ? "bg-white text-ink" : "text-white/70"}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* toast */}
      <div
        role="status"
        className={`pointer-events-none fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-[13px] text-white shadow-xl transition-all ${
          toast ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
        }`}
      >
        {toast}
      </div>
    </div>
  );
}
