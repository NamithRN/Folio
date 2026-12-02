import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

export type Device = "desktop" | "tablet" | "mobile";

export interface PreviewHandle {
  scrollToSection: (id: string) => void;
}

const WIDTHS: Record<Device, number | null> = { desktop: null, tablet: 820, mobile: 390 };

/** Renders generated portfolio HTML in an iframe, preserving scroll between updates. */
export const PreviewFrame = forwardRef<PreviewHandle, { html: string; device: Device; keepScroll?: boolean; title?: string }>(function PreviewFrame(
  { html, device, keepScroll = true, title = "Portfolio preview" },
  ref,
) {
  const frame = useRef<HTMLIFrameElement>(null);
  const scroll = useRef(0);
  const [doc, setDoc] = useState(html);

  // debounce updates for smoother typing
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        scroll.current = frame.current?.contentWindow?.scrollY ?? scroll.current;
      } catch {
        /* cross-origin guard */
      }
      setDoc(html);
    }, 220);
    return () => clearTimeout(t);
  }, [html]);

  useImperativeHandle(ref, () => ({
    scrollToSection: (id: string) => {
      const d = frame.current?.contentDocument;
      d?.querySelector(`[data-sid="${id}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
  }));

  const w = WIDTHS[device];
  const framed = device !== "desktop";

  return (
    <div className={`flex h-full w-full justify-center ${framed ? "items-start overflow-auto p-4 sm:p-6" : ""}`}>
      <div
        className={`h-full bg-white transition-[width] duration-300 ${framed ? "overflow-hidden rounded-[28px] border border-black/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,.35)]" : ""}`}
        style={{ width: w ? `${w}px` : "100%", maxWidth: "100%", minHeight: framed ? "min(100%, 860px)" : undefined }}
      >
        <iframe
          ref={frame}
          title={title}
          srcDoc={doc}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          className="h-full w-full border-0 bg-white"
          onLoad={() => {
            if (!keepScroll || !scroll.current) return;
            try {
              frame.current?.contentWindow?.scrollTo({ top: scroll.current, behavior: "instant" as ScrollBehavior });
            } catch {
              /* ignore */
            }
          }}
        />
      </div>
    </div>
  );
});
