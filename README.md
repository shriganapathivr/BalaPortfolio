# Balakumar J P — Portfolio

A high-end, single-page developer portfolio. Dark, minimal, glassy, with a
Three.js 3D hero (distorted glass icosahedron + particle field + subtle bloom),
GSAP scroll animations, and Lenis smooth scroll.

**Zero build step.** Plain HTML / CSS / JavaScript with all libraries pulled from CDN.

---

## Run it

### Option 1 — just open the file
Double-click `index.html`. It works directly from the filesystem.

> Note: Three.js is loaded as an ES module via an import map. A few browsers are
> stricter about `file://` module loading — if the 3D hero doesn't appear, use a
> local server (below). The site fully degrades to a clean static gradient hero
> either way, so content is never blocked.

### Option 2 — local server (recommended)
Any static server works. Pick one:

```bash
# Python 3
python -m http.server 5173

# Node (npx, no install)
npx serve .

# VS Code
# Right-click index.html → "Open with Live Server"
```

Then visit `http://localhost:5173`.

---

## Files

| File         | What it holds                                                        |
|--------------|---------------------------------------------------------------------|
| `index.html` | Markup, meta/SEO tags, CDN imports, section structure               |
| `style.css`  | All styling — design tokens, glass, layout, responsive, motion      |
| `main.js`    | Content data, interactions, scroll animation, and the Three.js scene |
| `README.md`  | This file                                                            |

No `node_modules`, no bundler, no config.

---

## Where to edit content

Everything text-based lives in two places:

**1. `main.js` → top of the file (`CONTENT DATA` section)**
- `ROLES` — the rotating typewriter sub-lines in the hero
- `SKILLS` — skill category cards (icon, title, tags)
- `PROJECTS` — project cards (title, optional badge, tech tags, description)

**2. `index.html`** — for prose sections that read more naturally as markup:
- Hero name / hook
- About paragraphs and stat counters (`data-count` / `data-suffix` attributes)
- Experience timeline entries
- Education cards
- Contact details (email, phone, LinkedIn, GitHub)

To change the colour scheme, edit the CSS custom properties under `:root` in
`style.css` (`--bg`, `--text`, `--accent-a`, `--accent-b`, etc.).

---

## Features

- **3D hero** — distorted glass icosahedron (custom simplex-noise vertex wobble),
  ~2000-point particle field, mouse-follow parallax (lerped), `UnrealBloomPass`.
- **Performance guards** — pixel ratio capped at 2, render loop paused when the
  hero scrolls off-screen (IntersectionObserver), reduced particle count on
  mobile, graceful no-WebGL / `prefers-reduced-motion` fallback to a static
  gradient.
- **Smooth scroll** (Lenis) + **GSAP ScrollTrigger** reveals, split-line heading
  reveals, timeline line-draw, hero parallax handoff.
- **Micro-interactions** — custom cursor, magnetic buttons, 3D tilt + glare on
  cards, animated stat counters, scroll-spy nav, scroll progress bar.
- **Accessible & responsive** — semantic HTML, focus states, ARIA where needed,
  `prefers-reduced-motion` respected, mobile-first from 375px → 4K. Cursor /
  tilt / magnetic effects auto-disable on touch devices.
- **SEO** — title, description, Open Graph + Twitter cards, theme colour, inline
  SVG favicon placeholder.

---

## Swap the placeholders

- **Favicon** — replace the inline SVG `data:` URI in `<head>`, or drop a
  `favicon.svg` next to `index.html` and point `<link rel="icon">` at it.
- **Open Graph image** — add an `og-image.png` (1200×630) next to `index.html`;
  the meta tags already reference it.

---

## Tech / CDN versions

- Three.js `0.160.0` (ES module + `examples/jsm` addons)
- GSAP `3.12.5` + ScrollTrigger
- Lenis `1.0.42`
- Google Fonts: Space Grotesk (display) + Inter (body)
