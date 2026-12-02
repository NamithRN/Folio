import { useMemo, useState } from "react";
import type { CategoryId } from "../types";
import { TEMPLATES } from "../data/templates";
import { CATEGORIES } from "../data/samples";
import { SECTION_DEFS, SECTION_ORDER } from "../data/sections";
import { FONTS, PALETTES } from "../data/palettes";
import { Icon } from "./Icon";
import { Logo, LogoMark } from "./Logo";
import { TemplateThumb } from "./TemplateThumb";
import { PreviewModal } from "./PreviewModal";

interface Props {
  hasSaved: boolean;
  onStart: (templateId: string) => void;
  onContinue: () => void;
}

const HERO_PICKS = ["designer-2", "developer-1", "photographer-3", "personal-5", "freelancer-4"];
const PAGE = 12;

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-black/45">{children}</span>
);

export function Landing({ hasSaved, onStart, onContinue }: Props) {
  const [menu, setMenu] = useState(false);
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [visible, setVisible] = useState(PAGE);
  const [previewId, setPreviewId] = useState<string | null>(null);

  const list = useMemo(() => TEMPLATES.filter((t) => cat === "all" || t.category === cat), [cat]);
  const shown = list.slice(0, visible);
  const previewIdx = previewId ? list.findIndex((t) => t.id === previewId) : -1;

  const pickCat = (c: CategoryId | "all") => {
    setCat(c);
    setVisible(PAGE);
    document.getElementById("templates")?.scrollIntoView({ behavior: "smooth" });
  };

  const NAV = [
    ["Templates", "#templates"],
    ["Sections", "#sections"],
    ["Customize", "#customize"],
    ["Open source", "#open-source"],
  ];

  return (
    <div className="min-h-dvh bg-paper text-ink">
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-paper/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <a href="#top" aria-label="Folio home">
            <Logo />
          </a>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} className="rounded-full px-4 py-2 text-[14px] text-black/60 transition hover:bg-black/5 hover:text-black">
                {l}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/NamithRN"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-2 rounded-full border border-black/10 px-4 text-[14px] font-medium transition hover:border-black/30 sm:flex"
            >
              <Icon name="github" size={16} /> GitHub
            </a>
            <button
              onClick={hasSaved ? onContinue : () => onStart("designer-2")}
              className="h-10 rounded-full bg-ink px-5 text-[14px] font-medium text-white transition hover:bg-black/80"
            >
              {hasSaved ? "Continue" : "Start building"}
            </button>
            <button onClick={() => setMenu((m) => !m)} aria-label="Menu" className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 md:hidden">
              <Icon name={menu ? "close" : "menu"} size={18} />
            </button>
          </div>
        </div>
        {menu && (
          <div className="border-t border-black/[0.06] bg-paper px-5 py-3 md:hidden">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setMenu(false)} className="block rounded-xl px-3 py-3 text-[16px] text-black/70 hover:bg-black/5">
                {l}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(255,90,44,0.10),transparent_70%)]" />
        <div className="relative mx-auto max-w-[1240px] px-5 pb-16 pt-14 sm:px-8 sm:pt-24">
          <div className="fade-up inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white px-4 py-1.5 text-[13px] text-black/65">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,.18)]" />
            Open source · Free forever · No sign-up
          </div>
          <h1 className="fade-up mt-7 max-w-[16ch] text-balance font-serif text-[clamp(3.2rem,9.5vw,8.2rem)] leading-[0.92] tracking-[-0.035em]" style={{ animationDelay: "80ms" }}>
            Portfolios, in a <em className="text-flame">single</em> file.
          </h1>
          <div className="mt-8 grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-end">
            <p className="fade-up max-w-[520px] text-[clamp(1.05rem,1.6vw,1.25rem)] leading-relaxed text-black/60" style={{ animationDelay: "160ms" }}>
              Folio is the open-source portfolio generator. Choose from {TEMPLATES.length} minimal templates, shape every section, and export one beautiful HTML file you can host anywhere.
            </p>
            <div className="fade-up flex flex-wrap gap-3 md:justify-end" style={{ animationDelay: "240ms" }}>
              <button
                onClick={() => onStart("designer-2")}
                className="group inline-flex h-13 items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[15px] font-medium text-white transition hover:bg-black/80"
              >
                Start building <Icon name="arrow" size={17} className="transition group-hover:translate-x-1" />
              </button>
              <a href="#templates" className="inline-flex items-center rounded-full border border-black/15 bg-white px-7 py-3.5 text-[15px] font-medium transition hover:border-black/40">
                Browse templates
              </a>
            </div>
          </div>

          {/* floating thumbs */}
          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
            {HERO_PICKS.map((id, i) => {
              const t = TEMPLATES.find((x) => x.id === id)!;
              return (
                <button
                  key={id}
                  onClick={() => setPreviewId(id)}
                  className={`fade-up group text-left transition-transform hover:-translate-y-1.5 ${i > 2 ? "hidden lg:block" : ""} ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`}
                  style={{ animationDelay: `${300 + i * 90}ms`, marginTop: i % 2 ? 28 : 0 }}
                  aria-label={`Preview ${t.name}`}
                >
                  <TemplateThumb design={t.design} className="shadow-[0_24px_50px_-28px_rgba(0,0,0,.35)]" />
                  <div className="mt-2 flex items-center justify-between px-1 text-[13px]">
                    <span className="font-medium">{t.name}</span>
                    <span className="text-black/40">{CATEGORIES.find((c) => c.id === t.category)?.short}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-black/[0.07] bg-white py-5" aria-hidden>
        <div className="marquee flex w-max gap-12 whitespace-nowrap font-serif text-[28px] italic text-black/70">
          {[...CATEGORIES, ...CATEGORIES, ...CATEGORIES, ...CATEGORIES].map((c, i) => (
            <span key={i} className="flex items-center gap-12">
              {c.label} <span className="not-italic text-flame">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* STATS */}
      <section className="mx-auto grid max-w-[1240px] grid-cols-2 gap-px px-5 py-16 sm:px-8 md:grid-cols-4">
        {[
          [`${TEMPLATES.length}`, "handcrafted templates"],
          [`${SECTION_ORDER.length}`, "section types"],
          ["1", "HTML file, zero dependencies"],
          ["0", "trackers, accounts or fees"],
        ].map(([n, l]) => (
          <div key={l} className="border-l border-black/10 px-5 py-3 first:border-0 md:first:border-l">
            <div className="font-serif text-[clamp(3rem,6vw,4.8rem)] leading-none tracking-tight">{n}</div>
            <div className="mt-2 text-[14px] text-black/50">{l}</div>
          </div>
        ))}
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-[1240px] px-5 pb-8 sm:px-8">
        <Eyebrow>Made for everyone</Eyebrow>
        <h2 className="mt-3 max-w-[18ch] font-serif text-[clamp(2.4rem,5.5vw,4.4rem)] leading-[0.98] tracking-[-0.03em]">A starting point for every kind of creator.</h2>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => pickCat(c.id)}
              className="group flex min-h-[170px] flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 text-left transition hover:-translate-y-1 hover:border-black/30 hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,.3)]"
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl" aria-hidden>
                  {c.emoji}
                </span>
                <span className="font-mono text-[12px] text-black/35">{TEMPLATES.filter((t) => t.category === c.id).length} templates</span>
              </div>
              <div>
                <div className="text-[19px] font-semibold tracking-tight">{c.label}</div>
                <div className="mt-1 text-[13.5px] leading-snug text-black/50">{c.blurb}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="templates" className="mx-auto max-w-[1240px] scroll-mt-20 px-5 py-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>The collection</Eyebrow>
            <h2 className="mt-3 font-serif text-[clamp(2.4rem,5.5vw,4.4rem)] leading-[0.98] tracking-[-0.03em]">{TEMPLATES.length} templates.</h2>
          </div>
          <p className="max-w-[360px] text-[15px] text-black/50">Click any template for a live, full-page preview with sample content. Everything is editable afterwards.</p>
        </div>

        <div className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {[{ id: "all", label: "All", n: TEMPLATES.length }, ...CATEGORIES.map((c) => ({ id: c.id, label: c.short, n: TEMPLATES.filter((t) => t.category === c.id).length }))].map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setCat(c.id as CategoryId | "all");
                setVisible(PAGE);
              }}
              className={`shrink-0 rounded-full border px-4 py-2 text-[14px] font-medium transition ${
                cat === c.id ? "border-ink bg-ink text-white" : "border-black/10 bg-white text-black/65 hover:border-black/30"
              }`}
            >
              {c.label} <span className={cat === c.id ? "text-white/50" : "text-black/30"}>{c.n}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((t) => (
            <article key={t.id} className="group">
              <button onClick={() => setPreviewId(t.id)} className="relative block w-full text-left" aria-label={`Preview ${t.name}`}>
                <TemplateThumb design={t.design} className="transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_26px_50px_-26px_rgba(0,0,0,.4)]" />
                <span className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/0 opacity-0 transition group-hover:bg-black/5 group-hover:opacity-100">
                  <span className="rounded-full bg-white px-4 py-2 text-[13px] font-medium shadow-lg">Live preview</span>
                </span>
              </button>
              <div className="mt-3 flex items-center justify-between gap-3 px-0.5">
                <div className="min-w-0">
                  <h3 className="truncate text-[15px] font-semibold tracking-tight">{t.name}</h3>
                  <p className="truncate text-[12.5px] text-black/45">
                    {CATEGORIES.find((c) => c.id === t.category)?.label} · {t.design.headingFont}
                  </p>
                </div>
                <button
                  onClick={() => onStart(t.id)}
                  className="shrink-0 rounded-full border border-black/12 px-3.5 py-1.5 text-[13px] font-medium transition hover:border-ink hover:bg-ink hover:text-white"
                >
                  Use
                </button>
              </div>
            </article>
          ))}
        </div>

        {visible < list.length && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setVisible((v) => v + PAGE)}
              className="rounded-full border border-black/15 bg-white px-8 py-3.5 text-[15px] font-medium transition hover:border-black/40"
            >
              Show more · {list.length - visible} left
            </button>
          </div>
        )}
      </section>

      {/* SECTIONS */}
      <section id="sections" className="scroll-mt-20 bg-ink py-20 text-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-white/45">Your page, your order</span>
          <h2 className="mt-3 max-w-[20ch] font-serif text-[clamp(2.4rem,5.5vw,4.4rem)] leading-[0.98] tracking-[-0.03em]">
            Add, remove, reorder. <em className="text-flame">Every</em> section.
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {SECTION_ORDER.map((t) => {
              const d = SECTION_DEFS[t];
              return (
                <div key={t} className="bg-ink p-6 transition hover:bg-white/[0.06]">
                  <div className="text-2xl" aria-hidden>
                    {d.emoji}
                  </div>
                  <div className="mt-5 text-[16px] font-medium">{d.label}</div>
                  <div className="mt-1 text-[13.5px] leading-snug text-white/45">{d.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8">
        <Eyebrow>How it works</Eyebrow>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["01", "Pick a template", "Preview any of the templates live, with realistic sample content for your craft."],
            ["02", "Make it yours", "Edit text, upload images, switch sections on and off, drag them into order and tune the design."],
            ["03", "Download & publish", "Get one self-contained index.html. Drop it on GitHub Pages, Netlify, Vercel, or any server."],
          ].map(([n, t, d]) => (
            <div key={n} className="rounded-3xl border border-black/10 bg-white p-8">
              <div className="font-mono text-[13px] text-flame">{n}</div>
              <h3 className="mt-10 font-serif text-[2rem] leading-none tracking-tight">{t}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-black/55">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CUSTOMIZE */}
      <section id="customize" className="mx-auto max-w-[1240px] scroll-mt-20 px-5 pb-20 sm:px-8">
        <div className="grid gap-10 rounded-[2rem] border border-black/10 bg-white p-6 sm:p-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Advanced customization</Eyebrow>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[0.98] tracking-[-0.03em]">Minimal by default. Limitless when you want it.</h2>
            <p className="mt-5 max-w-[460px] text-[15.5px] leading-relaxed text-black/55">
              Start from a calm baseline and push every dial — palette, typography, layout, spacing, even raw CSS.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {PALETTES.slice(0, 18).map((p) => (
                <span key={p.name} title={p.name} className="relative h-9 w-9 overflow-hidden rounded-full border border-black/10" style={{ background: p.bg }}>
                  <span className="absolute bottom-0 right-0 h-4 w-4 rounded-tl-full" style={{ background: p.accent }} />
                </span>
              ))}
            </div>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2">
            {[
              [`${PALETTES.length} palettes + any color`, "Background, text and accent"],
              [`${FONTS.length} Google fonts`, "Pair headings and body freely"],
              ["5 hero layouts", "Split, centered, editorial, bold, card"],
              ["4 navigation styles", "Bar, floating, minimal, sidebar"],
              ["Image uploads", "Embedded straight into your file"],
              ["Working contact form", "Via email or Formspree"],
              ["GitHub contributions", "Live graph and top repositories"],
              ["Custom favicon & SEO", "Title, description, emoji icon"],
              ["Custom CSS & head", "Analytics, scripts, your own styles"],
              ["JSON import / export", "Own your data, forever"],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-3 rounded-2xl bg-[#f7f5f2] p-4">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                  <Icon name="check" size={12} stroke={3} />
                </span>
                <span>
                  <span className="block text-[14px] font-medium">{t}</span>
                  <span className="block text-[12.5px] text-black/45">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* OPEN SOURCE CTA */}
      <section id="open-source" className="mx-auto max-w-[1240px] scroll-mt-20 px-5 pb-20 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-flame p-8 text-white sm:p-16">
          <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" />
          <div aria-hidden className="absolute -bottom-32 right-20 h-72 w-72 rounded-full bg-black/10" />
          <div className="relative max-w-[720px]">
            <h2 className="font-serif text-[clamp(2.6rem,7vw,5.6rem)] leading-[0.95] tracking-[-0.03em]">Free, open and yours to keep.</h2>
            <p className="mt-5 max-w-[520px] text-[17px] leading-relaxed text-white/85">
              No accounts, no tracking, no lock-in. Build your portfolio in minutes and own every byte of it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => onStart("designer-2")} className="rounded-full bg-white px-7 py-3.5 text-[15px] font-medium text-ink transition hover:bg-white/90">
                Start building
              </button>
              <a
                href="https://github.com/NamithRN"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-[15px] font-medium transition hover:bg-white/10"
              >
                <Icon name="github" size={17} /> Star on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-black/[0.08] bg-white">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo size={32} />
            <p className="mt-4 max-w-[320px] text-[14px] leading-relaxed text-black/50">The open-source portfolio generator. One file. Zero fuss. Award-worthy by default.</p>
          </div>
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-black/40">Explore</div>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {NAV.map(([l, h]) => (
                <li key={h}>
                  <a href={h} className="text-black/65 transition hover:text-black">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-black/40">Developer credits</div>
            <div className="mt-4 flex items-center gap-3">
              <LogoMark size={36} />
              <div>
                <div className="text-[15px] font-semibold">Namith RN</div>
                <div className="text-[12.5px] text-black/45">Designer & developer of Folio</div>
              </div>
            </div>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a href="https://namithrn.vercel.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-black/65 transition hover:text-flame">
                  Portfolio — namithrn.vercel.app <Icon name="arrowUR" size={13} />
                </a>
              </li>
              <li>
                <a href="https://github.com/NamithRN" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-black/65 transition hover:text-flame">
                  GitHub — @NamithRN <Icon name="arrowUR" size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-black/[0.06] py-5 text-center text-[12.5px] text-black/40">© {new Date().getFullYear()} Folio · Open source, made with care.</div>
      </footer>

      {previewId && previewIdx >= 0 && (
        <PreviewModal
          template={list[previewIdx]}
          onClose={() => setPreviewId(null)}
          onUse={(id) => {
            setPreviewId(null);
            onStart(id);
          }}
          onPrev={previewIdx > 0 ? () => setPreviewId(list[previewIdx - 1].id) : undefined}
          onNext={previewIdx < list.length - 1 ? () => setPreviewId(list[previewIdx + 1].id) : undefined}
        />
      )}
      {previewId && previewIdx < 0 && (
        <PreviewModal
          template={TEMPLATES.find((t) => t.id === previewId)!}
          onClose={() => setPreviewId(null)}
          onUse={(id) => {
            setPreviewId(null);
            onStart(id);
          }}
        />
      )}
    </div>
  );
}
