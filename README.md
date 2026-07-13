# Ravikiran Vajjhala — Portfolio

Modern, single-page portfolio website for a Solutions Architect & Engineering Leader.

## Tech Stack

- Plain HTML/CSS/JS (zero build step)
- Tailwind CSS via CDN
- Custom animations (fade-in on scroll, counter animations)
- Dark/Light mode with localStorage persistence
- Fully responsive

## Quick Start

```bash
# Option 1: Open directly in browser
open index.html

# Option 2: Serve locally
npx serve .
```

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## Deploy to Netlify

Simply drag the project folder to [Netlify Drop](https://app.netlify.com/drop) or:

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir .
```

## Structure

```
/
├── index.html          # Main single-page site
├── styles/
│   └── main.css        # Custom CSS (animations, glassmorphism, etc.)
├── scripts/
│   └── main.js         # All interactions, data, and rendering
├── public/
│   └── favicon.svg     # SVG favicon
├── package.json        # Minimal config for deployment
└── README.md
```

## Features

- Smooth scroll navigation
- Dark/light mode toggle with persistence
- Animated counters on scroll
- Expandable project cards
- Glassmorphism card design
- Responsive (mobile hamburger menu)
- No heavy dependencies — Lighthouse 95+ target
- One-command deploy ready

## Customization

All content data (projects, skills, experience) lives in `scripts/main.js` as structured data objects. Edit those to update content without touching HTML structure.

For the contact form, replace `https://formspree.io/f/placeholder` in `index.html` with your actual Formspree endpoint.
