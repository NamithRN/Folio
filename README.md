![Folio — Portfolios, in a single file.](assets/hero.svg)

<p align="center">
  <a href="https://github.com/NamithRN/Folio/stargazers"><img src="https://img.shields.io/github/stars/NamithRN/Folio?style=for-the-badge&logo=github&label=STARS&color=ff5a2c" alt="Stars"></a>
  <a href="https://github.com/NamithRN/Folio/network/members"><img src="https://img.shields.io/github/forks/NamithRN/Folio?style=for-the-badge&label=FORKS&color=111111" alt="Forks"></a>
  <a href="https://github.com/NamithRN/Folio/issues"><img src="https://img.shields.io/github/issues/NamithRN/Folio?style=for-the-badge&label=ISSUES&color=7c3aed" alt="Issues"></a>
  <a href="https://github.com/NamithRN/Folio/pulls"><img src="https://img.shields.io/github/issues-pr/NamithRN/Folio?style=for-the-badge&label=PULL%20REQUESTS&color=10b981" alt="Pull requests"></a>
  <a href="https://github.com/NamithRN/Folio/commits/main"><img src="https://img.shields.io/github/last-commit/NamithRN/Folio?style=for-the-badge&label=LAST%20COMMIT&color=8a857e" alt="Last commit"></a>
</p>

<p align="center">
  <a href="#quickstart"><b>Quickstart</b></a> &nbsp;·&nbsp;
  <a href="#first-time-in-a-terminal">Beginner setup</a> &nbsp;·&nbsp;
  <a href="#whats-inside">Features</a> &nbsp;·&nbsp;
  <a href="#templates">Templates</a> &nbsp;·&nbsp;
  <a href="#your-first-portfolio">Build one</a> &nbsp;·&nbsp;
  <a href="#ship-it">Deploy</a> &nbsp;·&nbsp;
  <a href="#faq">FAQ</a> &nbsp;·&nbsp;
  <a href="#contributing">Contribute</a>
</p>

**Folio** is an open-source portfolio generator for people who would rather *ship a portfolio* than configure one. Pick one of **104 templates**, write your story, tune the look, and download a **single, self-contained `index.html`** you can host anywhere — for free.

No account. No database. No backend. Your draft never leaves your browser.

| Pick a look | Make it yours | Ship it |
| :-- | :-- | :-- |
| **104 handcrafted templates** across 8 categories — developer, designer, student, photographer, freelancer, artist, business, personal. | **16 section types**, drag-to-reorder, live preview on desktop, tablet and mobile. | **One HTML file.** Styles, scripts and images are inlined. Drop it on any host — or double-click it. |
| <sub>No design skills required</sub> | <sub>30 palettes · 21 fonts · 5 hero layouts</sub> | <sub>No server, no database, no build step to publish</sub> |

---

## Quickstart

> [!TIP]
> **Just want to look around?** A hosted build runs at **[folio-two-beige.vercel.app](https://folio-two-beige.vercel.app)** — no install, no account. Come back below when you want your own copy.

![Animated terminal typing the four commands needed to run Folio locally, with a side panel explaining each step.](assets/install.svg)

### Four commands. That is the whole install.

```bash
# 1 — download the code
git clone https://github.com/NamithRN/Folio.git

# 2 — step into the folder
cd Folio

# 3 — install what it needs (only the first time)
npm install

# 4 — start the app
npm run dev
```

Then open **<http://localhost:5173>** in your browser. That's it. Pick a template and start writing.

<details>
<summary><b>What you should see — and it is working, promise</b></summary>

<br />

After `npm install` you will see a progress bar and a line like `added 95 packages in 3s`. After `npm run dev` you will see:

```text
  VITE v7.3.7  ready in 412 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

That `Local` line is your app. Click it, or paste it into your browser. Leave the terminal window open while you work. Press <kbd>Ctrl</kbd> + <kbd>C</kbd> in the terminal to stop the server when you are done.

</details>

<details>
<summary><b>I don't have Git installed</b></summary>

<br />

You don't need it. On this repository's page, click the green **Code** button → **Download ZIP**, then unzip it. Your folder will be called `Folio-main` instead of `Folio`, so use:

```bash
cd Folio-main
npm install
npm run dev
```

</details>

---

## First time in a terminal?

Every command above is just a sentence you type into a terminal. You only need one program installed: **Node.js**. It brings `npm` with it.

### Step 0 · Install Node.js (once, about five minutes)

1. Go to **[nodejs.org](https://nodejs.org)** and download the **LTS** installer for your system.
2. Run the installer and click **Next** through everything. The default options are correct.
3. **Close and reopen your terminal** — this is the step people forget. You want the terminal to learn where Node lives.

Check it worked:

```bash
node -v    # v22.12.0  (anything 20.19+ or 22.12+ is fine)
npm -v     # 10.x
```

> [!IMPORTANT]
> Seeing `v20.19` or newer? You're ready. Seeing `command not found: node`? Reopen the terminal, and if that fails, reinstall Node and make sure the installer finished.

### Step 1 · Open a terminal inside the folder

| System | Open this | Then go to the folder |
| :-- | :-- | :-- |
| **macOS** | Terminal (or <kbd>⌘</kbd> + <kbd>Space</kbd> → “Terminal”) | `cd ~/Downloads/Folio` |
| **Windows** | PowerShell (right-click Start → Terminal) | `cd $HOME\Downloads\Folio` |
| **Linux** | Your terminal emulator | `cd ~/Downloads/Folio` |

**Beginner trick:** type `cd ` (with the space), then drag the folder from Finder/Explorer into the terminal window. The path fills in for you. Press <kbd>Enter</kbd>.

Not sure you're in the right place? Run `ls` (macOS/Linux) or `dir` (Windows). You should see `package.json`, `index.html` and `src`.

### Step 2 · Understand the four commands

| Command | Plain English | Roughly |
| :-- | :-- | :-- |
| `git clone …` | Copies the project from GitHub to your computer. | 5 seconds |
| `cd Folio` | "Change directory" — walks into the new folder. | instant |
| `npm install` | Downloads the code libraries Folio uses into `node_modules/`. Run it once per download. | 10–60 seconds |
| `npm run dev` | Starts a local web server with hot reload. | 1 second |

Nothing here is permanent or dangerous. Delete the folder and every trace of Folio goes with it.

---

## What's inside

| Feature | What it gives you |
| :-- | :-- |
| 🎛️ **Visual builder, not a code editor** | Five tabs — *Profile, Sections, Design, Templates, Advanced* — with a live preview beside them. Change a color, watch it land instantly. |
| 🧩 **16 section types** | Hero, About, Skills, Experience, Education, Projects, GitHub, Achievements, Certifications, Services, Testimonials, Work, Resume / CV, Contact, Social links and Custom. Add the ones you want. |
| 🖱️ **Reorder, hide, duplicate** | Drag sections or use the arrows. Hide one without deleting it. Duplicate items inside any section. |
| 🎨 **30 palettes, your colors too** | Preset palettes for every mood, plus three color pickers for background, text and accent. |
| 🔤 **21 font families** | Serif, sans and mono — set headings and body text independently. |
| 🧱 **Layout recipes** | 5 hero layouts · 4 navigation styles · 4 project layouts · 3 skills layouts · 3 heading styles · 4 card styles · 3 content densities · corner-radius and content-width sliders · scroll animations on/off. |
| 👀 **Live preview, three sizes** | Desktop, tablet and mobile frames. Open the full page in a new tab at any moment. |
| 🐙 **GitHub section** | Point it at a username and your portfolio shows live stats, a contribution chart and your top repositories. |
| 🖼️ **Images handled for you** | Upload a photo and Folio resizes it to 1,200px and embeds it — no image host required. |
| 💾 **Autosave + real backups** | Your draft is saved in `localStorage` as you type. Export a JSON project file to move it between browsers or machines. |
| 🧪 **Power tools** | Custom CSS, extra `<head>` HTML, language code, page title, meta description and a generated favicon. |
| 📦 **One-file export** | `index.html` contains the styles, the scripts, the content and the images. Fonts are fetched from Google Fonts. |

## One file, every time

![Animation showing a folder of project files exporting into a single index.html portfolio.](assets/one-file.svg)

Click **Download HTML** and you get one file. Not a folder, not a zip, not a "project scaffold" — one `index.html` that opens by double-clicking and deploys by dragging.

What gets inlined:

- all CSS, including the generated layout and responsive rules;
- all JavaScript (scroll reveals, mobile menu, GitHub stats);
- your content and the generated favicon;
- uploaded images, resized and stored as data URLs.

Two live extras also need a connection: fonts come from Google Fonts, and the optional GitHub section loads its chart from `ghchart.rshah.org` plus stats from the GitHub API. Everything else in that file is self-contained.

---

## Your first portfolio

1. **Pick a template.** Click any thumbnail to preview it on desktop, tablet or mobile, then press **Use template**. You can change templates later without losing a word.
2. **Fill in *Profile*.** Name, role, tagline, email, location, photo. This feeds the hero, footer and contact section.
3. **Shape *Sections*.** Drag to reorder, hide what you don't need, add what you do. Every section has a title, an optional subtitle and editable items.
4. **Tune *Design*.** Start from a palette, then choose fonts, a hero layout, a nav style and how projects are displayed. This is where a template becomes *yours*.
5. **Hit *Download HTML*.** Open the file to check it, then host it (next section) or send it to whoever asked for your portfolio.

> [!TIP]
> Stuck for words? **Advanced → Start over with sample content** loads a fully written example for any of the eight categories, keeping your current design. Edit over it, or steal the structure.

### Handy keys

| Key | Does |
| :-- | :-- |
| <kbd>←</kbd> / <kbd>→</kbd> | Previous / next template |
| <kbd>Esc</kbd> | Close the preview |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | Stop the dev server (in the terminal) |

---

## Templates

104 templates, made from 13 starting points × 8 categories. Each one is a complete design system, not a color swap.

| Category | Built for | Templates |
| :-- | :-- | :--: |
| ⌨️ **Developer** | Engineers, hackers and open-source builders | 13 |
| 🎨 **Designer** | Product, brand and interaction designers | 13 |
| 🎓 **Student** | Grads, interns and first-time job seekers | 13 |
| 📷 **Photographer** | Image-first galleries and series | 13 |
| 🧑‍💻 **Freelancer** | Services, pricing and proof that sells | 13 |
| 🖌️ **Artist & Creator** | Illustrators, makers and video creators | 13 |
| 🏢 **Business** | Studios, agencies and small teams | 13 |
| 🌿 **Personal** | A tiny home on the internet, just for you | 13 |

Switching templates only changes the look — your content stays exactly where you put it.

---

## Ship it

You have an `index.html`. Any of these will take it in under a minute:

| Host | How | Cost |
| :-- | :-- | :-- |
| **Netlify Drop** | Drag the file onto [app.netlify.com/drop](https://app.netlify.com/drop). Rename it `index.html` first. | Free |
| **GitHub Pages** | New repo → upload `index.html` → **Settings → Pages → Deploy from a branch → main / root**. | Free |
| **Vercel** | `npx vercel` in the folder, or drag the file into the dashboard. | Free |
| **Cloudflare Pages** | **Create project → Direct upload**, drop the file in. | Free |
| **Anywhere else** | S3, a Raspberry Pi, a USB stick, an email attachment. It is one file. | Varies |

Custom domain? Every host above lets you attach one for free. No build command, no framework preset, no environment variables needed.

---

## FAQ

<details>
<summary><b>Do I need to know React or TypeScript to use Folio?</b></summary>

<br />

No. You need a browser and Node.js to run the builder. React and TypeScript are only interesting if you want to change how Folio itself works.

</details>

<details>
<summary><b>Is my data uploaded anywhere?</b></summary>

<br />

No. The builder is a static web app. Your draft is stored in your browser's `localStorage` under the key `folio:project:v1`. Images are resized in the browser and embedded as data URLs. Nothing is sent to a server — there isn't one.

Export a **JSON project file** from the *Advanced* tab if you want a real backup, or to continue on another computer.

</details>

<details>
<summary><b>`npm: command not found` (or `'npm' is not recognized`)</b></summary>

<br />

Node.js isn't installed, or your terminal was open before you installed it. Close the terminal, open a new one, and run `node -v` and `npm -v` again.

</details>

<details>
<summary><b>`npm.ps1 cannot be loaded` on Windows</b></summary>

<br />

PowerShell's execution policy is blocking the npm shim. Either use **Command Prompt** / **Git Bash** instead, or allow local scripts once:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

</details>

<details>
<summary><b>Port 5173 is already in use</b></summary>

<br />

Something else — probably another `npm run dev` — is running. Stop it with <kbd>Ctrl</kbd> + <kbd>C</kbd>, or ask Vite for a different port:

```bash
npm run dev -- --port 3000
```

</details>

<details>
<summary><b>`npm install` is slow, or fails behind a firewall</b></summary>

<br />

The first install downloads the toolchain, so 10–60 seconds is normal. On a restricted network, check that `registry.npmjs.org` is reachable, then retry:

```bash
npm install --no-audit --no-fund
```

</details>

<details>
<summary><b>I downloaded my portfolio — why are the images missing?</b></summary>

<br />

Uploaded images are embedded in the HTML, so they survive the download. Images you *linked* by URL stay linked — if the host goes away, the image does too. Re-upload the file in the image field to embed it.

</details>

<details>
<summary><b>Where did my draft go?</b></summary>

<br />

Clearing site data, using private browsing, or switching browsers will lose it — that is the trade-off for "no account". Use **Advanced → Export JSON** before clearing anything.

</details>

<details>
<summary><b>Can I use my own CSS?</b></summary>

<br />

Yes. *Advanced → Custom CSS* is appended to the exported stylesheet, and *Extra head HTML* lets you add analytics, meta tags or fonts.

</details>

<details>
<summary><b>Is there a license?</b></summary>

<br />

There isn't a license file in this repository yet. If you want to reuse the code, open an issue and let's sort it out.

</details>

---

## Tech stack

| Layer | Choice |
| :-- | :-- |
| UI | React 19 + TypeScript 5.9 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Utilities | `clsx` + `tailwind-merge` |
| Export | A hand-written HTML/CSS/JS generator — no runtime framework in the output |
| Export packaging | `vite-plugin-singlefile` for the app build |
| Storage | `localStorage` — no backend, no database, no auth |

## Project structure

```text
Folio/
├── assets/                 # README artwork (animated SVG)
├── index.html              # Vite entry point
├── src/
│   ├── components/
│   │   ├── Landing.tsx     # marketing page + template gallery
│   │   ├── Builder.tsx     # the editor shell, autosave, export
│   │   ├── PreviewFrame.tsx # sandboxed live preview (desktop/tablet/mobile)
│   │   └── builder/        # Profile · Sections · Design · Templates · Advanced
│   ├── data/
│   │   ├── templates.ts    # 104 generated templates
│   │   ├── palettes.ts     # 30 palettes, 21 fonts
│   │   ├── sections.ts     # 16 section definitions + fields
│   │   └── samples.ts      # starter content for every category
│   ├── lib/
│   │   ├── generate.ts     # the single-file HTML/CSS/JS generator
│   │   └── store.ts        # localStorage, file export, image resizing
│   ├── types.ts
│   └── index.css
└── vite.config.ts
```

### Scripts

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Start the dev server at `http://localhost:5173` |
| `npm run build` | Build the single-file app into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npx tsc --noEmit` | Type-check the project |

## Contributing

Contributions are genuinely welcome — this started as one person's idea and gets better with every contributor.

```bash
# fork the repo on GitHub, then:
git clone https://github.com/<your-username>/Folio.git
cd Folio
npm install
npm run dev
```

1. Create a branch: `git checkout -b feat/better-thing`
2. Make your change and check it in the browser.
3. Run `npm run build` (and `npx tsc --noEmit`) before pushing.
4. Open a pull request and describe what you changed and why.

Good places to help:

- **New templates and palettes** — add a category, a palette or a font pair in `src/data/`.
- **Accessibility** — keyboard paths, focus states, contrast in the generated HTML.
- **The generator** — `src/lib/generate.ts` is the heart of the project; more layouts live here.
- **Translations** — the exported page supports a language code; help make the UI follow.
- **Bug reports** — screenshots and the exact steps are gold.

There is no test suite yet, so a clear description and a manual check go a long way.

## Roadmap

- [x] Initial project setup
- [x] 104 templates across 8 categories
- [x] Visual builder with live, multi-device preview
- [x] 16 section types with drag-to-reorder
- [x] Single-file HTML export
- [x] Autosave, JSON backup and restore
- [x] Custom CSS, custom head HTML and generated favicons
- [ ] More templates — typography-led and photography-first
- [ ] Accessibility audit of every generated layout
- [ ] Interface translations
- [ ] Automated tests for the HTML generator
- [ ] One-click deploy presets
- [ ] Export to Next.js / Astro components

---

## Developer

**Namith RN** — developer, singer, creator.

- 🌐 Portfolio — [namithrn.vercel.app](https://namithrn.vercel.app)
- 🐙 GitHub — [@NamithRN](https://github.com/NamithRN)
- 📸 Instagram — [@erasmus_invictus](https://instagram.com/erasmus_invictus)

If Folio saved you a weekend, a ⭐ on the repo is the nicest thank-you. If it broke, [open an issue](https://github.com/NamithRN/Folio/issues) — that's a gift too.

<p align="center">
  <sub>Folio — your identity, beautifully built. One file at a time.</sub>
</p>
