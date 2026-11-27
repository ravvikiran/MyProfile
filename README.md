# Ravikiran Vajjhala — Portfolio Website

A single-page portfolio website for a Solutions Architect & Engineering Leader. Built with plain HTML, CSS, and JavaScript. No framework, no CDN CSS, no build step.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styling | Custom CSS with a small Tailwind-style utility subset (`styles/main.css`) |
| Scripting | Vanilla JavaScript (ES6+) |
| Fonts | Inter, Space Grotesk, JetBrains Mono (Google Fonts, variable weights) |
| Offline | Service worker (`sw.js`) + web app manifest |
| Icons | Inline SVG (no icon library dependency) |
| Deployment | Static — Vercel, Netlify, or any static host |

---

## Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- (Optional) Node.js 16+ if you want to use a local dev server
- (Optional) Git for version control

---

## Getting Started

### Option 1: Open Directly in Browser

Double-click `index.html` or open it in any browser. No server needed (the service worker only registers when served over http/https).

```
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

### Option 2: Local Development Server

A local server gives you a proper `localhost` URL (useful for testing forms and avoiding CORS issues).

```bash
# Build once, then serve the production output
npm install && npm run build && npx serve dist

# Or with Python (if installed)
python -m http.server 8000

# Or with PHP (if installed)
php -S localhost:8000
```

Then open `http://localhost:3000` (serve) or `http://localhost:8000` (python/php).

---

## Project Structure

```
MyProfile/
├── index.html           # Main HTML — all sections defined here
├── 404.html             # Not-found page
├── sw.js                # Service worker (bump CACHE_NAME after content changes)
├── manifest.json        # Web app manifest
├── styles/
│   └── main.css         # Custom CSS (animations, glassmorphism, theme)
├── scripts/
│   ├── content.js       # All site text: projects, skills, experience (edit here)
│   └── main.js          # Rendering and interactions
├── public/
│   └── favicon.svg      # Browser tab icon
├── build.mjs            # Production build (minify into dist/)
├── tests/               # Content checks + browser smoke test
├── .github/workflows/   # CI: lint, build, test
├── package.json         # Minimal metadata for deployment platforms
├── vercel.json          # Vercel deployment configuration
├── netlify.toml         # Netlify config (build, headers)
├── .gitignore           # Git ignore rules
├── README.md            # This file
└── USERMANUAL.md        # End-user guide for managing the site
```

---

## Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI (one-time)
npm install -g vercel

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

Or connect your GitHub repository to Vercel for automatic deployments on push.

### Deploy to Netlify

**Option A: Drag & Drop**
1. Go to https://app.netlify.com/drop
2. Run `npm run build`, then drag the generated `dist/` folder (not the project folder). `dist/` contains only the public, minified site.
3. You'll get a live URL immediately

**Option B: CLI**
```bash
# Install Netlify CLI (one-time)
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir .
```

**Option C: GitHub Integration**
1. Push the project to a GitHub repository
2. Log into Netlify → "Add new site" → "Import from Git"
3. Select your repository — Netlify auto-detects it as a static site

### Deploy to GitHub Pages

```bash
# Push to GitHub, then go to:
# Repository → Settings → Pages → Source: main branch → / (root)
```

---

## Customization Guide

### Updating Content

All portfolio content lives in `scripts/main.js` as JavaScript data objects:

| Data Object | What It Controls |
|-------------|-----------------|
| `projects` | Key Projects section (cards) |
| `skills` | Technical Skills section (pill tags) |
| `processSteps` | How I Think section (flow cards) |
| `timeline` | Experience section (timeline entries) |

Edit these objects to add, remove, or modify entries — the HTML regenerates automatically.

### Updating Static Content

These sections are defined directly in `index.html`:
- Hero (name, title, tagline)
- About Me (paragraphs)
- Metrics (counter values via `data-target` attributes)
- Education
- Contact information
- Footer text

### Setting Up the Contact Form

1. Go to https://formspree.io and create a free account
2. Create a new form and copy the form endpoint (e.g., `https://formspree.io/f/xabcdefg`)
3. In `index.html`, replace `https://formspree.io/f/placeholder` with your endpoint

### Changing Colors

The color palette is defined as CSS custom properties (`--color-navy`, `--color-accent`, etc.) at the top of `styles/main.css`. Light-mode overrides live under `html.light` selectors in the same file.

### Adding a Custom Domain

**Vercel:** Settings → Domains → Add your domain
**Netlify:** Site settings → Domain management → Add custom domain

---

## Performance

- No heavy images — all icons are inline SVG
- No CSS framework download; one local stylesheet
- Variable Google Fonts loaded with `preconnect` and `display=swap`
- Theme applied before first paint (no light/dark flash)
- Particle animation pauses off-screen and respects `prefers-reduced-motion`
- JS/CSS are served with `must-revalidate`, so updates reach visitors on the next load
- Run `npm run lighthouse` against `npm run dev` to check scores

---

## Browser Support

- Chrome 80+
- Firefox 78+
- Safari 14+
- Edge 80+
- Mobile browsers (iOS Safari, Chrome for Android)

---

## Troubleshooting

| Issue | Solution |
|-------|---------|
| Page is blank | Check browser console for JS errors. Ensure `scripts/main.js` is in the correct path. |
| Styles not loading | Check that `styles/main.css` path is correct. If you see old content after a deploy, bump `CACHE_NAME` in `sw.js`. |
| Counter not animating | Scroll the metrics section into view — counters trigger on scroll. |
| Contact form not working | Replace the placeholder Formspree URL with your actual endpoint. |
| Dark/light toggle not persisting | Ensure localStorage is enabled in your browser. |

---

## License

Personal portfolio — all rights reserved by Ravikiran Vajjhala.

---

## Scripts

| Command | What it does |
|---|---|
| `npm run build` | Minifies CSS/JS and copies public files to `dist/` |
| `npm run lint` | HTML, CSS and JS syntax checks |
| `npm test` | Content checks plus a browser smoke test (needs Chrome or Edge; set `CHROME_PATH` if not auto-detected) |
| `npm run lighthouse` | Lighthouse report against http://localhost:3000 |

Content lives in `scripts/content.js`. Edit text there. GitHub Actions (`.github/workflows/ci.yml`) runs lint, build and tests on every push.

