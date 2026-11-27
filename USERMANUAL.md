# User Manual — Portfolio Website

This guide explains how to use, navigate, and maintain the portfolio website as an end user or content owner.

---

## Table of Contents

1. [Navigating the Website](#navigating-the-website)
2. [Using Dark/Light Mode](#using-darklight-mode)
3. [Exploring Projects](#exploring-projects)
4. [Using the Contact Form](#using-the-contact-form)
5. [Mobile Navigation](#mobile-navigation)
6. [Updating Your Content](#updating-your-content)
7. [Managing the Contact Form](#managing-the-contact-form)
8. [Adding a New Project](#adding-a-new-project)
9. [Adding a New Job to Experience](#adding-a-new-job-to-experience)
10. [Adding New Skills](#adding-new-skills)
11. [Updating Personal Information](#updating-personal-information)
12. [Redeploying After Changes](#redeploying-after-changes)

---

## Navigating the Website

The website is a single-page application with smooth scrolling between sections.

### Desktop Navigation

A fixed navigation bar at the top provides links to all major sections:

| Link | Section |
|------|---------|
| About | Background, philosophy, domain expertise |
| Projects | Key projects with expandable details |
| Skills | Technical skills organized by category |
| Experience | Work history timeline |
| Contact | Contact form and details |

Click any link to smooth-scroll to that section. The navigation bar starts transparent and becomes solid as you scroll down.

### Scrolling Behavior

- Sections fade in as you scroll down
- Metric counters animate (count up) when they come into view
- The page uses smooth scrolling for all internal links

---

## Using Dark/Light Mode

The website defaults to **dark mode** (navy background with sky-blue accents).

### Toggle Theme

- **Desktop:** Click the moon/sun icon in the top-right of the navigation bar
- **Mobile:** Open the hamburger menu and tap "Toggle Theme"

Your preference is saved in your browser — it will persist across visits.

| Mode | Background | Text | Accent |
|------|-----------|------|--------|
| Dark (default) | Dark navy (#0f172a) | Light gray | Sky blue |
| Light | White | Dark charcoal | Ocean blue |

---

## Exploring Projects

The Projects section shows 6 key projects as expandable cards.

### Viewing a Project Summary

Each card shows:
- Project title
- Date range
- One-line summary describing the business outcome
- Technology tags

### Expanding Project Details

Click **"Show details"** (or anywhere on the card) to expand it. The expanded view reveals:

1. **Context** — What company, what problem, why it mattered
2. **What I Did** — Specific actions and architectural decisions
3. **Impact** — Measurable business outcomes

Click **"Hide details"** to collapse the card.

---

## Using the Contact Form

At the bottom of the page, there's a contact form with three fields:

| Field | Required | Description |
|-------|----------|-------------|
| Name | Yes | Your full name |
| Email | Yes | Your email address (for reply) |
| Message | Yes | Your message or inquiry |

Click **"Send Message"** to submit. The form sends to Formspree (a third-party form service) — no backend server is needed.

You can also reach out directly via the email and LinkedIn links displayed above the form.

---

## Mobile Navigation

On screens smaller than 768px:

1. The navigation links collapse into a **hamburger menu** (three horizontal lines icon)
2. Tap the hamburger icon to open a slide-in menu from the right
3. Tap any link to navigate — the menu closes automatically
4. Tap the **X** icon to close the menu manually

The layout adjusts to single-column on mobile for comfortable reading.

---

## Updating Your Content

All dynamic content is stored in one file: **`scripts/main.js`**

Open this file in any text editor (VS Code, Notepad++, or even Notepad) to make changes.

---

## Managing the Contact Form

### Setting Up Formspree

1. Visit https://formspree.io and sign up (free tier: 50 submissions/month)
2. Create a new form
3. Copy the endpoint URL (looks like `https://formspree.io/f/xabcdefg`)
4. Open `index.html`
5. Find this line:
   ```html
   <form action="https://formspree.io/f/placeholder" method="POST"
   ```
6. Replace `placeholder` with your form ID

### Receiving Submissions

Form submissions arrive directly in your email (the one you used to register on Formspree). You can also view them in the Formspree dashboard.

---

## Adding a New Project

Open `scripts/main.js` and find the `projects` array. Add a new object following this structure:

```javascript
{
  title: 'Your Project Title',
  date: 'Start Date – End Date',
  summary: 'One sentence describing the business outcome.',
  context: 'What company/situation, what was the problem, why did it matter.',
  actions: [
    'First thing you did',
    'Second thing you did',
    'Third thing you did'
  ],
  impact: [
    'First measurable result',
    'Second measurable result'
  ],
  tech: ['Tech1', 'Tech2', 'Tech3']
}
```

Add it to the beginning of the array (position 0) to show it first, or at the end to show it last.

### Tips for Writing Projects

- **Summary:** Lead with the business outcome, not the technology
- **Context:** Explain who the company is and what problem existed (a stranger should understand)
- **Actions:** Focus on decisions you made, not just tasks you completed
- **Impact:** Use numbers — percentages, time saved, users served, cost reduction
- **Tech:** List 4-8 key technologies (don't list everything)

---

## Adding a New Job to Experience

Find the `timeline` array in `scripts/main.js` and add a new object:

```javascript
{
  company: 'Company Name',
  role: 'Your Job Title',
  period: 'Start – End',
  location: 'City',
  context: 'One sentence about what the company does and its scale',
  points: [
    'Key achievement or responsibility 1',
    'Key achievement or responsibility 2',
    'Key achievement or responsibility 3'
  ]
}
```

Add it at the beginning of the array for the most recent position.

---

## Adding New Skills

Find the `skills` array in `scripts/main.js`. Each category is an object:

```javascript
{
  category: 'Category Name',
  items: ['Skill 1', 'Skill 2', 'Skill 3']
}
```

**To add a skill to an existing category:** Add it to the `items` array.

**To add a new category:** Add a new object to the `skills` array:

```javascript
{
  category: 'New Category',
  items: ['Skill A', 'Skill B', 'Skill C']
}
```

The grid auto-adjusts to accommodate new categories.

---

## Updating Personal Information

### Name, Title, Tagline

Open `index.html` and search for these elements in the Hero section:
- `<h1>` tag — Your name
- `<p id="hero-title">` — Your title
- The italic paragraph — Your tagline
- The regular paragraph — Your sub-text

### Contact Details

Search `index.html` for these to update:
- `ravikiran.vajj@gmail.com` — Your email (appears in 3 places)
- Phone number: removed from the site on purpose. Add it back only if you want it public.
- `linkedin.com/in/ravi-kiran-vajjhala` — Your LinkedIn URL (appears in 3 places)

### Metrics (Numbers Strip)

Find the metrics section in `index.html`. Each metric has a `data-target` attribute:

```html
<div class="counter" data-target="14">0</div>
```

Change the `data-target` value to update the animated number.

### Footer Year

Search for `© 2024` in `index.html` and update the year as needed.

---

## Redeploying After Changes

### If Hosted on Vercel (GitHub connected)

1. Save your changes
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update portfolio content"
   git push
   ```
3. Vercel auto-deploys within 30-60 seconds

### If Hosted on Netlify (GitHub connected)

Same as above — push to GitHub and Netlify auto-deploys.

### If Using Netlify Drop

1. Save your changes
2. Go to https://app.netlify.com/drop
3. Drag your updated project folder onto the page
4. It replaces your existing deployment

### If Using Manual CLI Deployment

```bash
# Vercel
vercel --prod

# Netlify
netlify deploy --prod --dir .
```

---

## FAQ

**Q: Do I need to install anything to edit the site?**
No. Edit text in `scripts/content.js` (projects, skills, experience) or `index.html` (hero, about, contact), then run `npm run build` and deploy the `dist` folder (or push to GitHub if auto-deploy is on).

**Q: Will my changes break the site?**
If you follow the JavaScript object structure shown above, no. If you accidentally break JSON syntax (missing comma, unclosed quote), the affected section won't render — check browser console (F12) for errors.

**Q: Can I add images?**
Yes. Place images in the `public/` folder and reference them with `<img src="public/your-image.jpg">`. Keep images optimized (under 200KB) for performance.

**Q: Can I add more sections?**
Yes. Add a new `<section>` in `index.html` following the pattern of existing sections. Add a nav link in the navigation bar if you want it accessible from the menu.

**Q: How do I update the favicon?**
Replace `public/favicon.svg` with your new SVG icon. Keep the filename the same.

**Q: The counters show wrong final numbers — how do I fix them?**
Update the `data-target` attribute on the counter elements in `index.html`. The counter for "AI Cost Reduction" automatically appends `%` instead of `+`.
