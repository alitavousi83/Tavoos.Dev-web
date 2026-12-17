# TAVOOS — Ali Tavousi

A premium personal brand site built as the primary Instagram link-in-bio destination. Cream editorial layout, oversized Anton typography, a lime brand signature, and three custom social cards.

Live content is driven by one file: [`src/config/site.ts`](src/config/site.ts).

---

## Run it

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # typecheck + production build to dist/
npm run preview    # preview the production build
```

Requires Node 20+.

---

## Customize

### Portrait

1. Crop your photo to **4:5** (recommended **1200 × 1500**).
2. Replace `public/portrait.jpg`. Keep the filename, or update `portrait` in `src/config/site.ts`.
3. Update `portraitAlt` with a short description of the image.

The bundled portrait is a designed placeholder, not a generated face. Regenerate it anytime with:

```bash
pip install pillow
npm run assets
```

### Name, bio, links, copy

Everything lives in `src/config/site.ts`:

| Field | Controls |
| --- | --- |
| `brand`, `name`, `nameUpper` | Wordmark and portrait caption |
| `role`, `headline*`, `description` | Hero copy |
| `availability`, `meta` | Status line |
| `socials[]` | Social cards and footer links (`name`, `handle`, `label`, `description`, `cta`, `href`) |
| `interests[]` | Featured focus rows |
| `about` | About copy and the black “Currently” card |
| `footer` | Copyright and sign-off |
| `portrait`, `portraitAlt` | Hero image |
| `url` | Canonical site URL used by tooling |

External links already open in a new tab with `rel="noopener noreferrer"`.

### Domain and social previews

Placeholder domain: `https://tavoos.example`. Replace it in:

- `index.html` — canonical, Open Graph, Twitter, JSON-LD
- `public/robots.txt` — sitemap URL
- `public/sitemap.xml` — page URL
- `src/config/site.ts` — `url`

Replace `public/og-image.png` with a real portrait-based share image if you prefer (1200 × 630). The current one is generated from the brand system.

---

## Design system

- **Palette** — Cream `#F5F1E8`, Black `#111111`, Lime `#C8FF00`, Soft Gray `#8A8A84` (decorative), with ink-alpha tones for accessible secondary text.
- **Type** — Anton (display), Instrument Serif (editorial italics), Instrument Sans (body/UI), IBM Plex Mono (metadata), self-hosted through Fontsource.
- **Motion** — CSS entrance animations, marquee, and an IntersectionObserver `Reveal` component. Everything collapses under `prefers-reduced-motion`.
- **A11y** — skip link, visible focus rings, semantic landmarks, labelled sections, 4.5:1+ text contrast, 24px+ tap targets, descriptive external-link text.
- **SEO** — descriptive title/description, canonical, Open Graph, Twitter card, Person JSON-LD, favicon, Apple touch icon, web manifest, robots and sitemap.

### Structure

```
src/
  config/site.ts        all personal content and links
  components/           Nav, Hero, Portrait, Ticker, About, Focus, Socials, Footer, Reveal, icons
  styles/base.css       tokens, reset, typography, motion, accessibility
  styles/sections.css   layout and responsive design
public/                 portrait, OG image, icons, favicon, noise, manifest, robots, sitemap
scripts/make_assets.py  regenerates the brand imagery with Pillow
scripts/qa.mjs          multi-viewport Puppeteer layout/accessibility smoke test
```

---

## QA

The site was checked at 360, 390, 768, 1280, 1440, and 1920 px wide: no horizontal overflow, no console errors, all reveals fire, nav active states track sections, card hover states work, and reduced-motion is respected. Lighthouse: **Accessibility 100, Best Practices 100, SEO 100** after the final pass.

To rerun the layout sweep:

```bash
npm install --no-save puppeteer-core
npm run qa               # writes qa/report.json + screenshots
```

Set `CHROME_PATH` if Chrome is not at the default Windows path.

---

## Deploy

`npm run build` produces a static `dist/` folder. Deploy it to Vercel, Netlify, Cloudflare Pages, GitHub Pages, or any static host — no server or routing rules required. After deploying, update the canonical/OG URLs and the sitemap to the real domain.
