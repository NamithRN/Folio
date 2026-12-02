import type { CSSProperties } from "react";
import type { Design } from "../types";

const bar = (w: number | string, h: number, color: string, o = 1, r = 99): CSSProperties => ({
  width: w,
  height: h,
  background: color,
  opacity: o,
  borderRadius: r,
});

export function TemplateThumb({ design, className = "" }: { design: Design; className?: string }) {
  const { bg, fg, accent, hero, nav, projects, card } = design;
  const rad = Math.min(design.radius, 14) * 0.5;
  const tint = `color-mix(in srgb, ${accent} 24%, ${bg})`;
  const line = `color-mix(in srgb, ${fg} 14%, ${bg})`;

  const Media = ({ style }: { style?: CSSProperties }) => (
    <div style={{ background: `linear-gradient(135deg, ${tint}, color-mix(in srgb, ${fg} 8%, ${bg}))`, borderRadius: rad, ...style }} />
  );

  const heroBlock = () => {
    switch (hero) {
      case "split":
        return (
          <div className="flex items-center gap-3">
            <div className="flex flex-1 flex-col gap-1.5">
              <div style={bar("84%", 9, fg)} />
              <div style={bar("56%", 9, fg)} />
              <div style={bar("70%", 3, fg, 0.35)} />
              <div style={bar(34, 9, accent, 1, rad + 2)} className="mt-1" />
            </div>
            <Media style={{ width: "34%", aspectRatio: "4/5" }} />
          </div>
        );
      case "center":
        return (
          <div className="flex flex-col items-center gap-1.5">
            <div style={{ ...bar(22, 22, tint), border: `2px solid ${bg}` }} />
            <div style={bar("62%", 9, fg)} />
            <div style={bar("38%", 9, fg)} />
            <div style={bar("50%", 3, fg, 0.35)} />
            <div style={bar(34, 9, accent, 1, rad + 2)} className="mt-0.5" />
          </div>
        );
      case "editorial":
        return (
          <div className="flex flex-col gap-1.5">
            <div style={bar("96%", 15, fg, 1, 3)} />
            <div style={bar("68%", 15, fg, 1, 3)} />
            <div className="mt-1 flex gap-2">
              <div style={bar("38%", 3, fg, 0.4)} />
              <div style={bar("38%", 3, fg, 0.4)} />
            </div>
            <Media style={{ width: "100%", height: 26 }} />
          </div>
        );
      case "bold":
        return (
          <div className="flex flex-col items-start gap-1.5">
            <Media style={{ width: 16, height: 16 }} />
            <div style={bar("90%", 15, fg, 1, 3)} />
            <div style={bar("60%", 15, fg, 1, 3)} />
            <div style={bar("40%", 5, accent)} />
          </div>
        );
      case "card":
        return (
          <div className="flex items-center gap-3 p-2.5" style={{ background: `color-mix(in srgb, ${accent} 10%, ${bg})`, border: `1px solid ${line}`, borderRadius: rad * 1.6 }}>
            <div className="flex flex-1 flex-col gap-1.5">
              <div style={bar("80%", 8, fg)} />
              <div style={bar("55%", 8, fg)} />
              <div style={bar("68%", 3, fg, 0.35)} />
              <div style={bar(30, 8, accent, 1, rad + 2)} />
            </div>
            <Media style={{ width: "30%", aspectRatio: "1/1" }} />
          </div>
        );
    }
  };

  const projectBlock = () => {
    if (projects === "list") {
      return (
        <div className="flex flex-col">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center justify-between py-1.5" style={{ borderTop: `1px solid ${line}` }}>
              <div style={bar(`${50 - i * 8}%`, 5, fg, 0.85)} />
              <div style={bar(8, 3, accent)} />
            </div>
          ))}
        </div>
      );
    }
    const cardStyle: CSSProperties =
      card === "outline"
        ? { border: `1px solid ${line}` }
        : card === "soft"
          ? { background: `color-mix(in srgb, ${fg} 5%, ${bg})` }
          : card === "shadow"
            ? { border: `1px solid ${line}`, boxShadow: "0 6px 12px -6px rgba(0,0,0,.25)" }
            : { borderTop: `1px solid ${fg}` };
    const cols = projects === "masonry" ? [30, 22, 26] : [24, 24, 24];
    return (
      <div className="grid grid-cols-3 items-start gap-1.5">
        {cols.map((h, i) => (
          <div key={i} className="overflow-hidden p-1" style={{ borderRadius: rad, ...cardStyle }}>
            <Media style={{ height: h, borderRadius: rad * 0.7 }} />
            <div className="mt-1" style={bar("70%", 3, fg, 0.7)} />
          </div>
        ))}
      </div>
    );
  };

  const navBlock = () => {
    if (nav === "floating")
      return (
        <div className="mx-auto flex w-3/4 items-center justify-between rounded-full px-2 py-1" style={{ border: `1px solid ${line}` }}>
          <div style={bar(14, 4, fg)} />
          <div className="flex gap-1">
            <div style={bar(8, 3, fg, 0.4)} />
            <div style={bar(8, 3, fg, 0.4)} />
            <div style={bar(8, 3, fg, 0.4)} />
          </div>
        </div>
      );
    if (nav === "side") return null;
    return (
      <div className="flex items-center justify-between pb-1.5" style={{ borderBottom: nav === "bar" ? `1px solid ${line}` : "none" }}>
        <div className="flex items-center gap-1">
          <div style={bar(5, 5, accent)} />
          <div style={bar(16, 4, fg)} />
        </div>
        <div className="flex gap-1.5">
          <div style={bar(10, 3, fg, 0.4)} />
          <div style={bar(10, 3, fg, 0.4)} />
          <div style={bar(10, 3, fg, 0.4)} />
        </div>
      </div>
    );
  };

  const content = (
    <div className="flex min-w-0 flex-1 flex-col gap-3.5">
      {navBlock()}
      {heroBlock()}
      <div className="flex items-center gap-1.5">
        <div style={bar(8, 3, accent)} />
        <div style={bar(30, 5, fg, 0.9)} />
      </div>
      {projectBlock()}
    </div>
  );

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-black/10 ${className}`}
      style={{ background: bg }}
      aria-hidden
    >
      <div className="flex h-full gap-3 p-3.5">
        {nav === "side" && (
          <div className="flex w-[22%] shrink-0 flex-col gap-2 pr-2" style={{ borderRight: `1px solid ${line}` }}>
            <div className="flex items-center gap-1">
              <div style={bar(5, 5, accent)} />
              <div style={bar("50%", 4, fg)} />
            </div>
            <div className="mt-1 flex flex-col gap-1.5">
              {[70, 55, 62, 48].map((w, i) => (
                <div key={i} style={bar(`${w}%`, 3, fg, i === 0 ? 0.9 : 0.35)} />
              ))}
            </div>
          </div>
        )}
        {content}
      </div>
    </div>
  );
}
