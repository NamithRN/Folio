import type { Favicon, Item, Project, Section } from "../types";
import { fontStack, googleFontsHref } from "../data/palettes";

/* ---------- helpers ---------- */
const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s?: string) => (s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);

const safeUrl = (u?: string) => {
  const v = (u ?? "").trim();
  if (!v) return "";
  if (/^(https?:|mailto:|tel:|#|\/|\.\/|\.\.\/|data:image\/|data:application\/pdf)/i.test(v)) return v;
  if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return "#";
  if (/^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(v)) return "https://" + v;
  return v.startsWith("www.") ? "https://" + v : "#";
};
const isLink = (u?: string) => {
  const s = safeUrl(u);
  return !!s && s !== "#";
};
const isExternal = (u: string) => /^https?:/i.test(u);

const para = (s?: string) =>
  (s ?? "")
    .split(/\n{2,}/)
    .filter((p) => p.trim())
    .map((p) => `<p>${esc(p.trim()).replace(/\n/g, "<br>")}</p>`)
    .join("");

const hexToRgb = (hex: string): [number, number, number] => {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h.slice(0, 6), 16);
  if (Number.isNaN(n)) return [0, 0, 0];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const luminance = (hex: string) => {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const onColor = (hex: string) => (luminance(hex) > 0.42 ? "#0a0a0a" : "#ffffff");

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => Array.from(w)[0]?.toUpperCase())
    .join("") || "F";

const tagList = (tags?: string) =>
  (tags ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

export const faviconHref = (f: Favicon) => {
  const rx = f.shape === "circle" ? 32 : f.shape === "square" ? 0 : 15;
  const chars = Array.from(f.text || "F").slice(0, 2);
  const size = chars.length > 1 ? 28 : 38;
  const y = chars.length > 1 ? 41 : 46;
  const txt = chars.join("").replace(/[<>&]/g, "");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='${rx}' fill='${f.bg}'/><text x='32' y='${y}' font-size='${size}' text-anchor='middle' font-family='system-ui,-apple-system,Segoe UI,sans-serif' font-weight='700' fill='${f.color}'>${txt}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
};

/* ---------- section renderers ---------- */
const media = (it: { image?: string; title: string }, i: number, cls = "media") => {
  const src = safeUrl(it.image);
  if (src) return `<div class="${cls}"><img src="${esc(src)}" alt="${esc(it.title)}" loading="lazy"></div>`;
  return `<div class="${cls} ph" style="--ang:${(i * 47 + 20) % 360}deg"><span>${esc(Array.from(it.title || "•")[0]?.toUpperCase())}</span></div>`;
};

const wrapLink = (it: Item, cls: string, inner: string, extra = "") => {
  const href = safeUrl(it.link);
  if (isLink(it.link)) {
    const ext = isExternal(href) ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a class="${cls}" href="${esc(href)}"${ext}${extra}>${inner}</a>`;
  }
  return `<div class="${cls}"${extra}>${inner}</div>`;
};

const delay = (i: number) => ` style="--d:${Math.min(i, 8) * 70}ms"`;
const rv = (i: number) => `rv"${delay(i)}`;

const renderItems: Record<string, (s: Section, p: Project) => string> = {
  about: (s) => {
    const img = safeUrl(s.fields.image);
    const stats = s.items.length
      ? `<div class="stats">${s.items
          .map((it, i) => `<div class="stat card ${rv(i)}><b>${esc(it.title)}</b><span>${esc(it.subtitle)}</span></div>`)
          .join("")}</div>`
      : "";
    return `<div class="about${img ? " has-img" : ""}">${
      img ? `<div class="about-img rv"><img src="${esc(img)}" alt="" loading="lazy"></div>` : ""
    }<div class="about-body rv prose">${para(s.fields.body)}</div></div>${stats}`;
  },

  skills: (s, p) => {
    const layout = p.design.skills;
    if (layout === "bars") {
      return `<div class="bars">${s.items
        .map(
          (it, i) =>
            `<div class="bar ${rv(i)}><div class="bar-top"><span>${esc(it.title)}</span><em>${it.level ?? 0}%</em></div><div class="track"><i style="--w:${Math.max(0, Math.min(100, it.level ?? 0))}%"></i></div></div>`,
        )
        .join("")}</div>`;
    }
    if (layout === "grid") {
      return `<div class="grid3">${s.items
        .map(
          (it, i) =>
            `<div class="card skill ${rv(i)}><strong>${esc(it.title)}</strong>${it.subtitle ? `<span class="meta">${esc(it.subtitle)}</span>` : ""}</div>`,
        )
        .join("")}</div>`;
    }
    const groups = new Map<string, Item[]>();
    s.items.forEach((it) => {
      const k = it.subtitle?.trim() || "";
      groups.set(k, [...(groups.get(k) ?? []), it]);
    });
    return `<div class="groups">${Array.from(groups.entries())
      .map(
        ([g, its], gi) =>
          `<div class="grp ${rv(gi)}>${g ? `<h3 class="meta">${esc(g)}</h3>` : ""}<div class="chips">${its
            .map((it) => `<span class="chip">${esc(it.title)}</span>`)
            .join("")}</div></div>`,
      )
      .join("")}</div>`;
  },

  experience: (s) =>
    `<ol class="timeline">${s.items
      .map(
        (it, i) =>
          `<li class="${rv(i)}><span class="meta">${esc(it.meta)}</span><h3>${esc(it.title)}</h3>${
            it.subtitle ? `<p class="accent">${esc(it.subtitle)}</p>` : ""
          }${it.text ? `<div class="prose">${para(it.text)}</div>` : ""}</li>`,
      )
      .join("")}</ol>`,

  education: (s) =>
    `<div class="grid2">${s.items
      .map(
        (it, i) =>
          `<div class="card ${rv(i)}><span class="meta">${esc(it.meta)}</span><h3>${esc(it.title)}</h3>${
            it.subtitle ? `<p class="accent">${esc(it.subtitle)}</p>` : ""
          }${it.text ? `<div class="prose small">${para(it.text)}</div>` : ""}</div>`,
      )
      .join("")}</div>`,

  projects: (s, p) => {
    const layout = p.design.projects;
    const tags = (it: Item) =>
      tagList(it.tags).length ? `<div class="tags">${tagList(it.tags).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : "";
    if (layout === "list") {
      return `<div class="plist">${s.items
        .map((it, i) =>
          wrapLink(
            it,
            `prow rv`,
            `<span class="idx meta">${String(i + 1).padStart(2, "0")}</span><div class="pmain"><h3>${esc(it.title)}</h3>${
              it.text ? `<p>${esc(it.text)}</p>` : ""
            }${tags(it)}</div><span class="meta pmeta">${esc(it.meta)}</span><span class="arrow">↗</span>`,
            delay(i),
          ),
        )
        .join("")}</div>`;
    }
    const card = (it: Item, i: number) =>
      wrapLink(
        it,
        `proj card rv`,
        `${media(it, i)}<div class="pbody">${it.meta ? `<span class="meta">${esc(it.meta)}</span>` : ""}<h3>${esc(it.title)}${
          isLink(it.link) ? ' <span class="arrow">↗</span>' : ""
        }</h3>${it.text ? `<p>${esc(it.text)}</p>` : ""}${tags(it)}</div>`,
        delay(i),
      );
    const cls = layout === "featured" ? "pgrid featured" : layout === "masonry" ? "pmasonry" : "pgrid";
    return `<div class="${cls}">${s.items.map(card).join("")}</div>`;
  },

  github: (s) => {
    const user = (s.fields.username || "").trim().replace(/^@/, "");
    if (!user) return `<p class="muted">Add your GitHub username to show your contribution graph.</p>`;
    const repos = (s.fields.repos || "yes").toLowerCase() !== "no";
    return `<div class="gh card rv" data-user="${esc(user)}" data-repos="${repos ? "1" : "0"}">
      <div class="gh-top"><a class="gh-user" href="https://github.com/${esc(user)}" target="_blank" rel="noopener noreferrer">@${esc(user)} ↗</a><div class="gh-stats"></div></div>
      <div class="gh-chart"><img data-src="https://ghchart.rshah.org/ACCENT/${esc(user)}" alt="GitHub contributions of ${esc(user)}" loading="lazy"></div>
      ${repos ? '<div class="gh-repos"></div>' : ""}
    </div>`;
  },

  achievements: (s) =>
    `<div class="grid3">${s.items
      .map(
        (it, i) =>
          `<div class="card ${rv(i)}><span class="meta">${esc(it.meta)}</span><h3>${esc(it.title)}</h3>${
            it.subtitle ? `<p class="accent">${esc(it.subtitle)}</p>` : ""
          }${it.text ? `<div class="prose small">${para(it.text)}</div>` : ""}</div>`,
      )
      .join("")}</div>`,

  certifications: (s) =>
    `<div class="rows">${s.items
      .map((it, i) =>
        wrapLink(
          it,
          "row rv",
          `<div><h3>${esc(it.title)}</h3><p>${esc(it.subtitle)}</p></div><span class="meta">${esc(it.meta)}</span>${
            isLink(it.link) ? '<span class="arrow">↗</span>' : '<span class="arrow ghost">✓</span>'
          }`,
          delay(i),
        ),
      )
      .join("")}</div>`,

  services: (s) =>
    `<div class="grid3">${s.items
      .map(
        (it, i) =>
          `<div class="card service ${rv(i)}><span class="meta">${String(i + 1).padStart(2, "0")}</span><h3>${esc(it.title)}</h3>${
            it.text ? `<div class="prose small">${para(it.text)}</div>` : ""
          }${it.meta ? `<span class="price">${esc(it.meta)}</span>` : ""}</div>`,
      )
      .join("")}</div>`,

  testimonials: (s) =>
    `<div class="grid3 quotes">${s.items
      .map(
        (it, i) =>
          `<figure class="card quote ${rv(i)}><span class="qm">“</span><blockquote>${esc(it.text)}</blockquote><figcaption><b>${esc(it.title)}</b><span>${esc(it.subtitle)}</span></figcaption></figure>`,
      )
      .join("")}</div>`,

  work: (s) =>
    `<div class="rows work">${s.items
      .map((it, i) =>
        wrapLink(
          it,
          "row rv",
          `<h3>${esc(it.title)}</h3><p>${esc(it.subtitle)}</p><span class="meta">${esc(it.meta)}</span>${
            isLink(it.link) ? '<span class="arrow">↗</span>' : '<span class="arrow ghost"></span>'
          }`,
          delay(i),
        ),
      )
      .join("")}</div>`,

  resume: (s) => {
    const href = safeUrl(s.fields.link);
    const dl = href.startsWith("data:") ? " download=\"resume\"" : "";
    return `<div class="card resume rv"><div class="prose">${para(s.fields.body)}</div>${
      s.fields.button
        ? `<a class="btn primary" href="${esc(href || "#")}"${dl} ${isExternal(href) ? 'target="_blank" rel="noopener noreferrer"' : ""}>${esc(s.fields.button)} <span>↓</span></a>`
        : ""
    }</div>`;
  },

  contact: (s, p) => {
    const email = s.fields.email || p.profile.email;
    return `<div class="contact">
      <div class="contact-info rv"><div class="prose">${para(s.fields.body)}</div>${
        email ? `<a class="mail" href="mailto:${esc(email)}">${esc(email)}</a>` : ""
      }${p.profile.location ? `<p class="muted loc">${esc(p.profile.location)}</p>` : ""}</div>
      <form class="cform card rv" data-action="${esc(safeUrl(s.fields.action))}" data-email="${esc(email)}" novalidate>
        <label><span>Name</span><input name="name" required autocomplete="name" placeholder="Your name"></label>
        <label><span>Email</span><input name="email" type="email" required autocomplete="email" placeholder="you@example.com"></label>
        <label><span>Message</span><textarea name="message" rows="5" required placeholder="Tell me about your project…"></textarea></label>
        <button class="btn primary" type="submit">${esc(s.fields.button || "Send message")} <span>→</span></button>
        <p class="fstatus" role="status"></p>
      </form></div>`;
  },

  social: (s) =>
    `<div class="pills">${s.items
      .map((it, i) =>
        wrapLink(it, "pill rv", `${esc(it.title)} <span>↗</span>`, delay(i)),
      )
      .join("")}</div>`,

  custom: (s) => {
    const img = safeUrl(s.fields.image);
    const btn =
      s.fields.button && isLink(s.fields.link)
        ? `<a class="btn primary" href="${esc(safeUrl(s.fields.link))}">${esc(s.fields.button)} <span>→</span></a>`
        : "";
    return `${
      s.fields.body || img
        ? `<div class="about${img ? " has-img" : ""}">${img ? `<div class="about-img rv"><img src="${esc(img)}" alt="" loading="lazy"></div>` : ""}<div class="about-body rv prose">${para(s.fields.body)}${btn ? `<div class="btns">${btn}</div>` : ""}</div></div>`
        : ""
    }${
      s.items.length
        ? `<div class="grid3 custom-items">${s.items
            .map((it, i) =>
              wrapLink(it, "card rv", `<h3>${esc(it.title)}</h3>${it.text ? `<div class="prose small">${para(it.text)}</div>` : ""}`, delay(i)),
            )
            .join("")}</div>`
        : ""
    }`;
  },
};

/* ---------- CSS ---------- */
const buildCss = (p: Project) => {
  const d = p.design;
  const bp = d.nav === "side" ? 999 : 759;
  const sp = d.density === "compact" ? 80 : d.density === "spacious" ? 150 : 112;
  const btnR = d.radius >= 22 ? 999 : d.radius;
  const lab = d.uppercaseLabels
    ? "text-transform:uppercase;letter-spacing:.09em;font-size:12px;"
    : "letter-spacing:.01em;font-size:13px;";
  return `
:root{--bg:${d.bg};--fg:${d.fg};--accent:${d.accent};--on:${onColor(d.accent)};
--muted:color-mix(in srgb,var(--fg) 62%,var(--bg));--line:color-mix(in srgb,var(--fg) 13%,var(--bg));
--card:color-mix(in srgb,var(--fg) 5%,var(--bg));--r:${d.radius}px;--br:${btnR}px;--w:${d.width}px;--sp:clamp(64px,10vw,${sp}px);
--hf:${fontStack(d.headingFont)};--bf:${fontStack(d.bodyFont)};--mono:ui-monospace,SFMono-Regular,Menlo,monospace}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{background:var(--bg);color:var(--fg);font-family:var(--bf);line-height:1.65;font-size:17px;-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{max-width:100%;display:block}
a{color:inherit;text-decoration:none}
h1,h2,h3{font-family:var(--hf);line-height:1.1;letter-spacing:-.02em;font-weight:600}
h3{font-size:1.2rem;line-height:1.25}
ul,ol{list-style:none}
::selection{background:var(--accent);color:var(--on)}
.wrap{max-width:var(--w);margin:0 auto;padding:0 clamp(20px,4vw,40px)}
.muted{color:var(--muted)}
.accent{color:var(--accent);font-weight:500}
.meta,.badge{font-family:var(--mono);color:var(--muted);${lab}}
.prose p+p{margin-top:1em}.prose{color:color-mix(in srgb,var(--fg) 82%,var(--bg))}.prose.small{font-size:15px;margin-top:10px}
section{padding:var(--sp) 0;scroll-margin-top:20px}
.btn{display:inline-flex;align-items:center;gap:10px;padding:.9em 1.5em;border-radius:var(--br);font-weight:600;font-size:15px;border:1px solid var(--fg);transition:transform .25s,background .25s,color .25s;cursor:pointer;font-family:var(--bf);line-height:1.2}
.btn.primary{background:var(--accent);border-color:var(--accent);color:var(--on)}
.btn.ghost{background:transparent;color:var(--fg);border-color:var(--line)}
.btn:hover{transform:translateY(-2px)}.btn.ghost:hover{border-color:var(--fg)}
.btn span{transition:transform .25s}.btn:hover span{transform:translateX(3px)}
.btn:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid var(--accent);outline-offset:3px}

/* nav */
.nav{z-index:50}
.nav-in{display:flex;align-items:center;justify-content:space-between;gap:24px;height:68px}
.brand{font-family:var(--hf);font-weight:700;font-size:1.15rem;letter-spacing:-.02em;display:inline-flex;align-items:center;gap:10px}
.brand i{width:10px;height:10px;border-radius:99px;background:var(--accent);display:inline-block}
.links{display:flex;gap:6px;align-items:center}
.links a{padding:8px 12px;border-radius:var(--br);font-size:14px;color:var(--muted);transition:color .2s,background .2s}
.links a:hover,.links a.on{color:var(--fg);background:var(--card)}
.burger{display:none;background:none;border:1px solid var(--line);width:42px;height:42px;border-radius:var(--br);cursor:pointer;color:var(--fg);align-items:center;justify-content:center;flex-direction:column;gap:5px}
.burger span{display:block;width:18px;height:1.5px;background:currentColor;transition:transform .3s,opacity .3s}
.nav.open .burger span:first-child{transform:translateY(3.2px) rotate(45deg)}.nav.open .burger span:last-child{transform:translateY(-3.2px) rotate(-45deg)}
.nav-bar{position:sticky;top:0;background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.nav-floating{position:fixed;top:14px;left:50%;transform:translateX(-50%);width:min(calc(100% - 28px),760px);background:color-mix(in srgb,var(--bg) 80%,transparent);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid var(--line);border-radius:999px;box-shadow:0 10px 40px -16px rgba(0,0,0,.25)}
.nav-floating .nav-in{height:56px;padding:0 10px 0 22px}
.nav-minimal{position:absolute;top:0;left:0;right:0}
.nav-minimal .links a{background:none!important;padding:8px 10px}
.nav-side .nav-in{height:68px}
@media(min-width:${bp + 1}px){
.nav-side{position:fixed;left:0;top:0;bottom:0;width:240px;border-right:1px solid var(--line);padding:32px 20px;background:var(--bg)}
.nav-side .nav-in{flex-direction:column;align-items:flex-start;height:100%;padding:0;gap:32px}
.nav-side .links{flex-direction:column;align-items:stretch;width:100%;gap:2px}
.nav-side .links a{padding:9px 12px}
body.side{padding-left:240px}
body.side .wrap{padding-inline:clamp(28px,5vw,64px)}
}
@media(max-width:${bp}px){
.nav-side{position:sticky;top:0;background:color-mix(in srgb,var(--bg) 85%,transparent);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.burger{display:inline-flex}
.links{display:none;position:absolute;left:0;right:0;top:100%;flex-direction:column;align-items:stretch;background:var(--bg);border:1px solid var(--line);border-radius:calc(var(--r) + 4px);padding:10px;margin:8px 14px 0;box-shadow:0 24px 48px -20px rgba(0,0,0,.3)}
.nav-floating .links{margin:10px 0 0;border-radius:24px}
.nav.open .links{display:flex}
.links a{padding:12px 14px;font-size:16px}
}

/* hero */
.hero{padding:clamp(120px,16vw,180px) 0 clamp(40px,7vw,90px)}
.nav-bar~main .hero,.nav-side~main .hero{padding-top:clamp(64px,9vw,110px)}
.hero-in{display:grid;gap:clamp(32px,5vw,72px);align-items:center}
.hero h1{font-size:clamp(2.7rem,7vw,5.2rem);letter-spacing:-.04em;line-height:1;font-weight:700;overflow-wrap:anywhere}
.badge{display:inline-flex;align-items:center;gap:9px;padding:7px 14px;border:1px solid var(--line);border-radius:999px;margin-bottom:26px;background:var(--card)}
.badge i{width:8px;height:8px;border-radius:99px;background:#22c55e;box-shadow:0 0 0 4px rgba(34,197,94,.22)}
.role{font-size:clamp(1.1rem,2vw,1.4rem);color:var(--muted);margin-top:18px;font-family:var(--hf);font-weight:500}
.lead{font-size:clamp(1.05rem,1.6vw,1.2rem);max-width:560px;margin-top:20px;color:color-mix(in srgb,var(--fg) 82%,var(--bg))}
.btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}
.hero-media{border-radius:var(--r);overflow:hidden;background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 24%,var(--bg)),color-mix(in srgb,var(--fg) 6%,var(--bg)));position:relative}
.hero-media img{width:100%;height:100%;object-fit:cover}
.mono{display:grid;place-items:center;width:100%;height:100%;font:700 clamp(2.4rem,9vw,6rem)/1 var(--hf);color:var(--accent);letter-spacing:-.04em}
.hero-split .hero-in{grid-template-columns:1.2fr .8fr}
.hero-split .hero-media{aspect-ratio:4/5;max-width:420px;width:100%;justify-self:end}
.hero-center{text-align:center}.hero-center .hero-in{grid-template-columns:1fr;justify-items:center}
.hero-center .hero-media{order:-1;width:124px;height:124px;border-radius:999px;border:4px solid var(--bg);box-shadow:0 0 0 1px var(--line)}
.hero-center .mono{font-size:2.4rem}
.hero-center .lead{margin-inline:auto}.hero-center .btns{justify-content:center}
.hero-center h1{font-size:clamp(2.8rem,8vw,6rem)}
.hero-editorial .hero-in{grid-template-columns:1fr}
.hero-editorial h1{font-size:clamp(3.2rem,12.5vw,10.5rem);letter-spacing:-.055em;line-height:.88}
.hsub{display:block}
.hero-editorial .hsub{display:grid;grid-template-columns:1fr 1fr;gap:clamp(20px,4vw,64px);margin-top:clamp(24px,4vw,48px);align-items:start}
.hero-editorial .role{margin-top:0}.hero-editorial .lead{margin-top:0}
.hero-editorial .hero-media{aspect-ratio:21/9;width:100%}
.hero-editorial .mono{font-size:clamp(3rem,14vw,10rem);opacity:.9}
.hero-bold .hero-in{grid-template-columns:1fr;justify-items:start}
.hero-bold h1{font-size:clamp(3rem,10.5vw,8.6rem);letter-spacing:-.05em;line-height:.93}
.hero-bold .role{color:var(--accent);font-size:clamp(1.3rem,3.2vw,2.3rem);margin-top:22px}
.hero-bold .hero-media{order:-1;width:84px;height:84px}
.hero-bold .mono{font-size:1.9rem}
.hero-card .hero-in{grid-template-columns:1.15fr .85fr;background:color-mix(in srgb,var(--accent) 9%,var(--bg));border:1px solid var(--line);border-radius:calc(var(--r)*1.6);padding:clamp(24px,5vw,64px)}
.hero-card .hero-media{aspect-ratio:1/1;max-width:400px;width:100%;justify-self:end}
@media(max-width:759px){
.hero-split .hero-in,.hero-card .hero-in{grid-template-columns:1fr}
.hero-split .hero-media,.hero-card .hero-media{justify-self:start;max-width:260px;order:-1}
.hero-editorial .hsub{grid-template-columns:1fr}
.hero-editorial .hero-media{aspect-ratio:16/10}
}

/* section headers */
.sh{margin-bottom:clamp(32px,5vw,56px);display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 18px}
.sh h2{font-size:clamp(2rem,4.6vw,3.4rem);letter-spacing:-.035em;font-weight:700}
.sh .num{color:var(--accent)}
.sh .sub{flex-basis:100%;color:var(--muted);max-width:620px;margin-top:6px}
.hs-plain .sh .num{display:none}
.hs-line .sh{padding-bottom:20px;border-bottom:1px solid var(--line)}
.hs-line .sh .num{display:none}
.hs-numbered .sh{flex-direction:row}

/* cards */
.card{border-radius:var(--r);padding:clamp(20px,2.4vw,28px);transition:transform .35s,box-shadow .35s,border-color .35s}
[data-card=outline] .card{border:1px solid var(--line)}
[data-card=soft] .card{background:var(--card)}
[data-card=shadow] .card{background:var(--bg);border:1px solid var(--line);box-shadow:0 1px 2px rgba(0,0,0,.04),0 18px 40px -22px rgba(0,0,0,.28)}
[data-card=flat] .card{border-radius:0;border-top:1px solid var(--fg);padding-inline:0;background:none}
.card h3{margin-top:10px}
.grid2{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
.grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:18px}
@media(max-width:759px){.grid2{grid-template-columns:1fr}}

/* about */
.about{display:grid;gap:clamp(28px,5vw,64px);align-items:center}
.about.has-img{grid-template-columns:.8fr 1.2fr}
.about-img{border-radius:var(--r);overflow:hidden;aspect-ratio:4/5}.about-img img{width:100%;height:100%;object-fit:cover}
.about-body{font-size:clamp(1.1rem,2vw,1.4rem);line-height:1.6;max-width:760px}
.about-body .btns{margin-top:24px}
@media(max-width:759px){.about.has-img{grid-template-columns:1fr}}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:18px;margin-top:clamp(32px,5vw,56px)}
.stat b{display:block;font:700 clamp(2rem,4.4vw,3.2rem)/1 var(--hf);letter-spacing:-.04em;color:var(--accent)}
.stat span{display:block;margin-top:8px;color:var(--muted);font-size:14px}

/* skills */
.groups{display:grid;gap:28px}
.grp .meta{margin-bottom:12px;font-weight:500}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chip{padding:9px 16px;border:1px solid var(--line);border-radius:var(--br);font-size:15px;background:var(--card);transition:all .25s}
.chip:hover{background:var(--accent);color:var(--on);border-color:var(--accent);transform:translateY(-2px)}
.bars{display:grid;grid-template-columns:repeat(2,1fr);gap:26px 56px}
@media(max-width:759px){.bars{grid-template-columns:1fr}}
.bar-top{display:flex;justify-content:space-between;font-weight:500;margin-bottom:10px;font-size:15px}
.bar-top em{font-style:normal;font-family:var(--mono);color:var(--muted);font-size:13px}
.track{height:6px;border-radius:99px;background:var(--line);overflow:hidden}
.track i{display:block;height:100%;width:var(--w);background:var(--accent);border-radius:99px;transform-origin:left;transition:transform 1.2s cubic-bezier(.2,.7,.2,1) .2s}
.anim .rv:not(.in) .track i{transform:scaleX(0)}
.skill strong{font:600 1.1rem var(--hf);display:block}.skill .meta{display:block;margin-top:6px}

/* timeline */
.timeline{border-left:1px solid var(--line);margin-left:6px}
.timeline li{position:relative;padding:0 0 clamp(28px,4vw,44px) clamp(22px,4vw,40px)}
.timeline li:last-child{padding-bottom:0}
.timeline li:before{content:"";position:absolute;left:-6px;top:6px;width:11px;height:11px;border-radius:99px;background:var(--bg);border:2px solid var(--accent)}
.timeline h3{margin-top:6px;font-size:clamp(1.3rem,2.4vw,1.7rem)}.timeline .accent{margin-top:2px}.timeline .prose{margin-top:10px;max-width:640px;font-size:16px}

/* rows */
.rows{border-top:1px solid var(--line)}
.row{display:grid;grid-template-columns:1.4fr 1fr auto 28px;gap:20px;align-items:center;padding:22px 4px;border-bottom:1px solid var(--line);transition:padding .3s,background .3s}
a.row:hover{padding-left:16px;background:var(--card)}
.row p{color:var(--muted);font-size:15px}
.row h3{margin:0}
.rows:not(.work) .row{grid-template-columns:1fr auto 28px}
.arrow{color:var(--accent);font-family:var(--mono);transition:transform .3s}.arrow.ghost{opacity:.4}
a:hover>.arrow,a:hover .arrow{transform:translate(3px,-3px)}
@media(max-width:759px){.row,.rows:not(.work) .row{grid-template-columns:1fr auto;gap:6px 16px}.work .row .meta{grid-column:1;grid-row:3}.work .row p{grid-column:1}.row .arrow{grid-row:1;grid-column:2}.rows:not(.work) .row .meta{grid-column:1}}

/* projects */
.media{aspect-ratio:16/10;overflow:hidden;position:relative}
.media img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.2,.7,.2,1)}
.ph{background:linear-gradient(var(--ang,135deg),color-mix(in srgb,var(--accent) 28%,var(--bg)),color-mix(in srgb,var(--fg) 7%,var(--bg)));display:grid;place-items:center}
.ph span{font:700 clamp(3rem,8vw,5.5rem)/1 var(--hf);color:color-mix(in srgb,var(--accent) 70%,var(--bg));opacity:.7;letter-spacing:-.05em;transition:transform .6s}
.proj{padding:0!important;overflow:hidden;display:block;height:100%}
[data-card=flat] .proj{overflow:visible;border-top:0!important}
[data-card=flat] .proj .media{border-radius:var(--r)}
.proj:hover .media img,.proj:hover .ph span{transform:scale(1.05)}
a.proj:hover{transform:translateY(-4px)}
.pbody{padding:22px 24px 26px}[data-card=flat] .pbody{padding-inline:0}
.pbody h3{margin-top:6px;font-size:1.35rem}.pbody p{margin-top:10px;color:var(--muted);font-size:15px}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:16px}
.tag{font-size:12px;padding:4px 10px;border-radius:var(--br);border:1px solid var(--line);color:var(--muted)}
.pgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:22px}
.pgrid.featured .proj:first-child{grid-column:1/-1;display:grid;grid-template-columns:1.3fr 1fr;align-items:center}
.pgrid.featured .proj:first-child .media{aspect-ratio:16/11;height:100%}
.pgrid.featured .proj:first-child h3{font-size:clamp(1.6rem,3vw,2.3rem)}
.pmasonry{columns:2;column-gap:22px}
.pmasonry .proj{break-inside:avoid;margin-bottom:22px;height:auto}
.pmasonry .proj:nth-child(3n+1) .media{aspect-ratio:4/5}.pmasonry .proj:nth-child(3n+2) .media{aspect-ratio:1/1}.pmasonry .proj:nth-child(3n) .media{aspect-ratio:4/3}
@media(max-width:759px){.pgrid,.pgrid.featured .proj:first-child{grid-template-columns:1fr}.pmasonry{columns:1}}
.plist{border-top:1px solid var(--fg)}
.prow{display:grid;grid-template-columns:48px 1fr auto 28px;gap:20px;align-items:start;padding:28px 4px;border-bottom:1px solid var(--line);transition:padding .35s,background .35s}
a.prow:hover{padding-left:18px;background:var(--card)}
.prow h3{font-size:clamp(1.4rem,3vw,2.2rem);margin:0}.prow p{color:var(--muted);margin-top:8px;max-width:560px;font-size:15px}
.prow .idx{padding-top:8px}.prow .pmeta{padding-top:8px}.prow .arrow{padding-top:6px;font-size:1.4rem}
@media(max-width:759px){.prow{grid-template-columns:32px 1fr 24px;gap:12px}.prow .pmeta{display:none}}

/* github */
.gh-top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px}
.gh-user{font:600 1.25rem var(--hf)}.gh-user:hover{color:var(--accent)}
.gh-stats{display:flex;gap:28px;flex-wrap:wrap}.gh-stats div{font-size:13px;color:var(--muted)}.gh-stats b{display:block;font:700 1.5rem var(--hf);color:var(--fg)}
.gh-chart{margin-top:22px;background:#fff;border-radius:calc(var(--r)*.6);padding:16px;overflow-x:auto}.gh-chart img{min-width:560px;width:100%;opacity:0;transition:opacity .6s}.gh-chart img.ok{opacity:1}
.gh-repos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px;margin-top:22px}
.gh-repos a{display:block;border:1px solid var(--line);border-radius:calc(var(--r)*.7);padding:16px;transition:border-color .2s,transform .2s}.gh-repos a:hover{border-color:var(--accent);transform:translateY(-2px)}
.gh-repos b{display:block;font-family:var(--hf);font-size:15px}.gh-repos p{font-size:13px;color:var(--muted);margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.gh-repos small{display:block;margin-top:10px;font:12px var(--mono);color:var(--muted)}

/* services / quotes / resume */
.service .price{display:inline-block;margin-top:18px;font:500 13px var(--mono);color:var(--accent)}
.qm{font:700 4rem/0.6 var(--hf);color:var(--accent);display:block;height:28px}
.quote blockquote{font-size:1.08rem;margin-top:8px;line-height:1.6}
.quote figcaption{margin-top:20px;display:flex;flex-direction:column;font-size:14px;color:var(--muted)}.quote figcaption b{color:var(--fg);font-size:15px}
.resume{display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between;font-size:1.15rem}
.pills{display:flex;flex-wrap:wrap;gap:10px}
.pill{padding:12px 20px;border:1px solid var(--line);border-radius:var(--br);font-weight:500;transition:all .25s;background:var(--card)}
.pill span{color:var(--accent);margin-left:4px;display:inline-block;transition:transform .25s}
.pill:hover{background:var(--fg);color:var(--bg);border-color:var(--fg)}.pill:hover span{transform:translate(2px,-2px)}

/* contact */
.contact{display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,5vw,72px);align-items:start}
.contact .prose{font-size:clamp(1.1rem,2vw,1.35rem)}
.mail{display:inline-block;margin-top:28px;font:600 clamp(1.2rem,3vw,1.9rem) var(--hf);border-bottom:2px solid var(--accent);word-break:break-all}
.mail:hover{color:var(--accent)}.loc{margin-top:16px;font-size:15px}
.cform{display:grid;gap:18px}
.cform label{display:grid;gap:8px}.cform label span{font-size:13px;font-weight:600}
.cform input,.cform textarea{width:100%;font:inherit;font-size:16px;color:var(--fg);background:var(--bg);border:1px solid var(--line);border-radius:calc(var(--br)*.7);padding:13px 16px;transition:border-color .2s}
.cform input:focus,.cform textarea:focus{border-color:var(--accent);outline:none}
.cform textarea{resize:vertical;min-height:120px}
.cform .btn{justify-self:start}
.fstatus{font-size:14px;color:var(--muted);min-height:1.2em}
@media(max-width:759px){.contact{grid-template-columns:1fr}}

/* footer */
footer{border-top:1px solid var(--line);padding:36px 0 44px;color:var(--muted);font-size:14px}
.foot{display:flex;flex-wrap:wrap;gap:14px 28px;justify-content:space-between;align-items:center}
.foot a:hover{color:var(--accent)}
.foot nav{display:flex;gap:18px;flex-wrap:wrap}
.top{position:fixed;right:20px;bottom:20px;width:46px;height:46px;border-radius:99px;border:1px solid var(--line);background:var(--bg);color:var(--fg);cursor:pointer;opacity:0;pointer-events:none;transform:translateY(10px);transition:all .3s;font-size:18px;z-index:40;box-shadow:0 8px 24px -10px rgba(0,0,0,.3)}
.top.show{opacity:1;pointer-events:auto;transform:none}.top:hover{background:var(--accent);color:var(--on);border-color:var(--accent)}

/* reveal */
.anim .rv{opacity:0;translate:0 22px;transition:opacity .9s cubic-bezier(.2,.7,.2,1) var(--d,0ms),translate .9s cubic-bezier(.2,.7,.2,1) var(--d,0ms),transform .35s,box-shadow .35s,background .3s,padding .3s,border-color .3s}
.anim .rv.in{opacity:1;translate:none}
.anim .hero .hl{animation:up 1s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--d,0ms)}
@keyframes up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.anim .rv{opacity:1;translate:none;transition:none}.anim .hero .hl{animation:none}html{scroll-behavior:auto}}
`;
};

/* ---------- script ---------- */
const SCRIPT = String.raw`
(function(){
var d=document,nav=d.querySelector('.nav'),b=d.querySelector('.burger');
if(b)b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o)});
d.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){
 var h=a.getAttribute('href');if(h==='#'){e.preventDefault();return}
 var t=d.getElementById(h.slice(1));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});if(nav)nav.classList.remove('open')}})});
var els=d.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -6% 0px'});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
var links=[].slice.call(d.querySelectorAll('.links a[href^="#"]')),secs=links.map(function(a){return d.getElementById(a.getAttribute('href').slice(1))});
var top=d.querySelector('.top');
function onScroll(){var y=window.scrollY||d.documentElement.scrollTop;if(top)top.classList.toggle('show',y>700);
 var cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<window.innerHeight*.35)cur=i});
 links.forEach(function(a,i){a.classList.toggle('on',i===cur)})}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(top)top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
var f=d.querySelector('.cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();
 var st=f.querySelector('.fstatus'),a=f.getAttribute('data-action'),to=f.getAttribute('data-email'),fd=new FormData(f);
 if(!f.checkValidity()){st.textContent='Please fill in all fields with a valid email.';return}
 if(d.documentElement.hasAttribute('data-preview')){st.textContent='Preview mode: the form is live in your exported file.';return}
 if(a){fetch(a,{method:'POST',body:fd,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;f.reset();st.textContent='Thank you! Your message has been sent.'}).catch(function(){st.textContent='Something went wrong. Please email me directly.'})}
 else if(to){window.location.href='mailto:'+to+'?subject='+encodeURIComponent('Hello from '+fd.get('name'))+'&body='+encodeURIComponent(fd.get('message')+'\n\n— '+fd.get('name')+' ('+fd.get('email')+')');st.textContent='Opening your email app…'}
 else st.textContent='No receiving email set yet.'});
var g=d.querySelector('.gh');
if(g){var u=g.getAttribute('data-user'),img=g.querySelector('.gh-chart img');
 if(img){img.onload=function(){img.classList.add('ok')};img.onerror=function(){var c=img.parentNode;if(c)c.style.display='none'};img.src=img.getAttribute('data-src').replace('ACCENT',getComputedStyle(d.documentElement).getPropertyValue('--accent').trim().replace('#',''))}
 fetch('https://api.github.com/users/'+u).then(function(r){return r.json()}).then(function(j){
  if(j.message)return;var s=g.querySelector('.gh-stats');
  [['Repos',j.public_repos],['Followers',j.followers],['Following',j.following]].forEach(function(x){var el=d.createElement('div'),bb=d.createElement('b');bb.textContent=x[1];el.appendChild(bb);el.appendChild(d.createTextNode(x[0]));s.appendChild(el)})}).catch(function(){});
 if(g.getAttribute('data-repos')==='1'){fetch('https://api.github.com/users/'+u+'/repos?sort=stargazers&per_page=100').then(function(r){return r.json()}).then(function(rs){
  if(!Array.isArray(rs))return;var box=g.querySelector('.gh-repos');
  rs.filter(function(r){return!r.fork}).sort(function(a,b){return b.stargazers_count-a.stargazers_count}).slice(0,6).forEach(function(r){
   var a=d.createElement('a');a.href=r.html_url;a.target='_blank';a.rel='noopener noreferrer';
   var t=d.createElement('b');t.textContent=r.name;var p=d.createElement('p');p.textContent=r.description||'';var m=d.createElement('small');m.textContent=(r.language||'—')+'  ★ '+r.stargazers_count;
   a.appendChild(t);a.appendChild(p);a.appendChild(m);box.appendChild(a)})}).catch(function(){})}}
})();
`;

/* ---------- main ---------- */
export interface GenOptions {
  preview?: boolean;
}

export const generateHtml = (project: Project, opts: GenOptions = {}): string => {
  const { profile, design: d, settings: st } = project;
  const enabled = project.sections.filter((s) => s.enabled);

  // unique ids
  const seen: Record<string, number> = {};
  const ids = new Map<string, string>();
  enabled.forEach((s) => {
    const base = s.type === "hero" ? "home" : s.type;
    seen[base] = (seen[base] ?? 0) + 1;
    ids.set(s.id, seen[base] === 1 ? base : `${base}-${seen[base]}`);
  });

  const navSections = enabled.filter((s) => s.type !== "hero" && s.type !== "social" && s.title.trim());

  const renderHero = (s: Section) => {
    const img = safeUrl(profile.avatar);
    const f = s.fields;
    const btn = (label?: string, link?: string, cls = "primary") =>
      label ? `<a class="btn ${cls}" href="${esc(safeUrl(link) || "#")}">${esc(label)} <span>→</span></a>` : "";
    return `<section id="${ids.get(s.id)}" data-sid="${s.id}" class="hero hero-${d.hero}"><div class="wrap hero-in">
  <div class="hero-text">
    ${f.eyebrow ? `<span class="badge hl"><i></i>${esc(f.eyebrow)}</span>` : ""}
    <h1 class="hl" style="--d:80ms">${esc(profile.name)}</h1>
    <div class="hsub">
      <p class="role hl" style="--d:160ms">${esc(profile.role)}</p>
      <div><p class="lead hl" style="--d:240ms">${esc(profile.tagline)}</p>
      <div class="btns hl" style="--d:320ms">${btn(f.cta, f.ctaLink)}${btn(f.cta2, f.cta2Link, "ghost")}</div></div>
    </div>
  </div>
  <div class="hero-media hl" style="--d:200ms">${
    img ? `<img src="${esc(img)}" alt="${esc(profile.name)}">` : `<div class="mono">${esc(initials(profile.name))}</div>`
  }</div>
</div></section>`;
  };

  let n = 0;
  const body = enabled
    .map((s) => {
      if (s.type === "hero") return renderHero(s);
      n += 1;
      const fn = renderItems[s.type];
      const sub = s.fields.subtitle?.trim();
      return `<section id="${ids.get(s.id)}" data-sid="${s.id}" data-type="${s.type}"><div class="wrap">
${
  s.title.trim() || sub
    ? `<header class="sh rv"><span class="num meta">${String(n).padStart(2, "0")}</span><h2>${esc(s.title)}</h2>${sub ? `<p class="sub">${esc(sub)}</p>` : ""}</header>`
    : ""
}
${fn ? fn(s, project) : ""}
</div></section>`;
    })
    .join("\n");

  const social = enabled.find((s) => s.type === "social");
  const brand = st.brand || profile.name;
  const fonts = googleFontsHref([d.headingFont, d.bodyFont]);
  const navHtml = `<nav class="nav nav-${d.nav}" aria-label="Main"><div class="${d.nav === "floating" ? "" : "wrap "}nav-in">
  <a class="brand" href="#home"><i></i>${esc(brand)}</a>
  <button class="burger" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span></button>
  <ul class="links">${navSections.map((s) => `<li><a href="#${ids.get(s.id)}">${esc(s.title)}</a></li>`).join("")}</ul>
</div></nav>`;

  const year = new Date().getFullYear();
  const footLinks = social
    ? `<nav>${social.items
        .filter((i) => isLink(i.link))
        .map((i) => `<a href="${esc(safeUrl(i.link))}" target="_blank" rel="noopener noreferrer">${esc(i.title)}</a>`)
        .join("")}</nav>`
    : "";

  const htmlAttrs = [
    `lang="${esc(st.lang || "en")}"`,
    d.animations && !opts.preview ? 'class="anim"' : "",
    opts.preview ? "data-preview" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const title = st.siteTitle || `${profile.name} — ${profile.role}`;

  return `<!doctype html>
<html ${htmlAttrs}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(st.description)}">
<meta name="theme-color" content="${esc(d.bg)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(st.description)}">
<meta property="og:type" content="website">
<meta name="generator" content="Folio — open-source portfolio generator">
<link rel="icon" type="image/svg+xml" href="${faviconHref(st.favicon)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${fonts}" rel="stylesheet">
<style>${buildCss(project)}${(st.customCss || "").replace(/<\/style/gi, "<\\/style")}</style>
<noscript><style>.rv{opacity:1!important;translate:none!important}.hl{animation:none!important}</style></noscript>
${st.customHead || ""}
</head>
<body class="hs-${d.headingStyle}${d.nav === "side" ? " side" : ""}" data-card="${d.card}">
${navHtml}
<main>
${body}
</main>
<footer><div class="wrap foot">
  <span>© ${year} ${esc(profile.name)}${profile.location ? " · " + esc(profile.location) : ""}</span>
  ${footLinks}
  ${st.showBranding ? `<span>Built with <a href="https://github.com/NamithRN" target="_blank" rel="noopener noreferrer">Folio</a></span>` : ""}
</div></footer>
${st.backToTop ? '<button class="top" aria-label="Back to top">↑</button>' : ""}
<script>${SCRIPT}</script>
</body>
</html>`;
};
