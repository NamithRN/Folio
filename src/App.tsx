import { useCallback, useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { Project } from "./types";
import { Landing } from "./components/Landing";
import { Builder } from "./components/Builder";
import { loadProject, makeProject, saveProject } from "./lib/store";

const isBuilderHash = () => window.location.hash === "#/builder";

export default function App() {
  const [project, setProject] = useState<Project | null>(() => loadProject());
  const [inBuilder, setInBuilder] = useState(() => isBuilderHash() && !!loadProject());

  useEffect(() => {
    const onHash = () => setInBuilder(isBuilderHash() && !!loadProject());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const start = useCallback((templateId: string) => {
    if (loadProject() && !window.confirm("Starting a new portfolio replaces your saved draft. Continue?")) return;
    const p = makeProject(templateId);
    saveProject(p);
    setProject(p);
    window.location.hash = "#/builder";
    setInBuilder(true);
    window.scrollTo(0, 0);
  }, []);

  const resume = useCallback(() => {
    window.location.hash = "#/builder";
    setInBuilder(true);
    window.scrollTo(0, 0);
  }, []);

  const exit = useCallback(() => {
    history.replaceState(null, "", window.location.pathname + window.location.search);
    setInBuilder(false);
  }, []);

  if (inBuilder && project) {
    return <Builder project={project} setProject={setProject as Dispatch<SetStateAction<Project>>} onExit={exit} />;
  }
  return <Landing hasSaved={!!project} onStart={start} onContinue={resume} />;
}
