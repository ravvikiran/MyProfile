# Ravikiran Vajjhala — Portfolio Website

A modern, single-page portfolio website for a Solutions Architect & Engineering Leader. Built with plain HTML/CSS/JS and Tailwind CSS (via CDN) — no build step required.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styling | Tailwind CSS (CDN), Custom CSS |
| Scripting | Vanilla JavaScript (ES6+) |
| Fonts | Inter, JetBrains Mono (Google Fonts) |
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

Simply double-click `index.html` or open it in any browser. Everything loads from CDN — no server needed.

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
# Using npx (no install needed)
npx serve .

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
├── styles/
│   └── main.css         # Custom CSS (animations, glassmorphism, theme)
├── scripts/
│   └── main.js          # JavaScript (data, rendering, interactions)
├── public/
│   └── favicon.svg      # Browser tab icon
├── package.json         # Minimal metadata for deployment platforms
├── vercel.json          # Vercel deployment configuration
├── netlify.toml         # Netlify deployment configuration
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
2. Drag the entire project folder onto the page
3. Done — you'll get a live URL immediately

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
- Education & Certifications
- Contact information
- Footer text

### Setting Up the Contact Form

1. Go to https://formspree.io and create a free account
2. Create a new form and copy the form endpoint (e.g., `https://formspree.io/f/xabcdefg`)
3. In `index.html`, replace `https://formspree.io/f/placeholder` with your endpoint

### Changing Colors

The color palette is defined in the `<script>` tag in `index.html` (Tailwind config):

```javascript
colors: {
  navy: '#0f172a',           // Dark mode background
  accent: {
    dark: '#38bdf8',         // Accent color (dark mode)
    light: '#0284c7'         // Accent color (light mode)
  }
}
```

Additional color overrides are in `styles/main.css` and in the `applyLightModeStyles()` function in `scripts/main.js`.

### Adding a Custom Domain

**Vercel:** Settings → Domains → Add your domain
**Netlify:** Site settings → Domain management → Add custom domain

---

## Performance

- No heavy images — all icons are inline SVG
- Tailwind CSS loaded from CDN with JIT compilation
- Fonts loaded with `preconnect` for faster loading
- Lazy scroll animations via IntersectionObserver
- Target: Lighthouse 95+ on all metrics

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
| Styles not loading | Ensure internet connection (Tailwind loads from CDN). Check that `styles/main.css` path is correct. |
| Counter not animating | Scroll the metrics section into view — counters trigger on scroll. |
| Contact form not working | Replace the placeholder Formspree URL with your actual endpoint. |
| Dark/light toggle not persisting | Ensure localStorage is enabled in your browser. |

---

## License

Personal portfolio — all rights reserved by Ravikiran Vajjhala.
