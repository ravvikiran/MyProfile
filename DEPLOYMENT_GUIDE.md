# Deployment Guide — Portfolio Website

Step-by-step instructions to deploy your portfolio website to Vercel or Netlify. Both platforms offer free hosting for static sites with custom domain support.

---

## Table of Contents

1. [Before You Start (Prerequisites)](#before-you-start)
2. [Option A: Deploy to Vercel](#option-a-deploy-to-vercel)
3. [Option B: Deploy to Netlify](#option-b-deploy-to-netlify)
4. [Setting Up a Custom Domain](#setting-up-a-custom-domain)
5. [Updating Your Site After Deployment](#updating-your-site-after-deployment)
6. [Which Platform Should I Choose?](#which-platform-should-i-choose)

---

## Before You Start

### What You Need

| Requirement | Why | How to Get It |
|-------------|-----|---------------|
| GitHub account | To store your code and enable auto-deploys | https://github.com/signup |
| Git installed on your machine | To push code to GitHub | https://git-scm.com/downloads |
| Node.js (optional) | Only needed if using CLI deployment | https://nodejs.org |

### Push Your Code to GitHub First

Both Vercel and Netlify work best when connected to a GitHub repository. Here's how to set that up:

**Step 1:** Create a new repository on GitHub
1. Go to https://github.com/new
2. Repository name: `portfolio` (or any name you prefer)
3. Keep it **Public** (free hosting requires public repos on free plans)
4. Do NOT initialize with README (you already have one)
5. Click **"Create repository"**

**Step 2:** Push your local code to GitHub

Open a terminal/command prompt in your project folder (`MyProfile`) and run:

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

> **Note:** If you've never used Git before, you may be prompted to sign in to GitHub. Follow the browser prompts to authenticate.

---

## Option A: Deploy to Vercel

Vercel is the simplest option — it auto-detects static sites and deploys in under a minute.

### Method 1: Vercel Dashboard (No CLI — Recommended for First Time)

**Step 1:** Create a Vercel account
1. Go to https://vercel.com
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"** and authorize Vercel

**Step 2:** Import your repository
1. After signing in, you'll land on the Vercel dashboard
2. Click **"Add New..."** → **"Project"**
3. You'll see a list of your GitHub repositories
4. Find and click **"Import"** next to your portfolio repository

**Step 3:** Configure the project
1. **Project Name:** Leave as-is or customize (this becomes your URL: `yourname.vercel.app`)
2. **Framework Preset:** Select **"Other"** (it's a static site, not Next.js)
3. **Root Directory:** Leave as `./` (default)
4. **Build Command:** `npm run build` (already set in `vercel.json`)
5. **Output Directory:** `dist` (already set in `vercel.json`)
6. Click **"Deploy"**

**Step 4:** Wait for deployment
1. Vercel will build and deploy in 20-40 seconds
2. You'll see a success screen with a preview of your site
3. Your site is live at: `https://your-project-name.vercel.app`

**Step 5:** Visit your live site
1. Click the URL shown on the success screen
2. Verify everything looks correct
3. Bookmark this URL — it's your live portfolio!

---

### Method 2: Vercel CLI (For Terminal Users)

**Step 1:** Install the Vercel CLI
```bash
npm install -g vercel
```

**Step 2:** Navigate to your project folder
```bash
cd "C:\Users\rvajjhala\Downloads\Personal Docs\MyProfile"
```

**Step 3:** Run the deploy command
```bash
vercel
```

**Step 4:** Answer the prompts
```
? Set up and deploy? → Y
? Which scope? → Select your account
? Link to existing project? → N
? What's your project's name? → ravikiran-portfolio (or any name)
? In which directory is your code located? → ./
? Want to modify these settings? → N
```

**Step 5:** Deploy to production
```bash
vercel --prod
```

Your site is now live. The CLI will print the production URL.

---

## Option B: Deploy to Netlify

### Method 1: Netlify Drop (Fastest — No Account Needed Initially)

This is the absolute fastest way to get your site live — drag and drop.

**Step 1:** Open Netlify Drop
1. Go to https://app.netlify.com/drop
2. No sign-in required for the initial deploy

**Step 2:** Drag your project folder
1. Open File Explorer and navigate to your `MyProfile` folder
2. Run `npm run build`, then drag the **`dist` folder** (not the project folder) onto the Netlify Drop page
3. Drop it in the designated area

**Step 3:** Wait 10-20 seconds
1. Netlify uploads and deploys your files
2. You'll get a random URL like `https://random-name-12345.netlify.app`

**Step 4:** Claim your site (optional but recommended)
1. Click **"Claim this site"** to create a Netlify account
2. Sign up with GitHub for easiest workflow
3. Once claimed, you can rename the URL and set up custom domains

> **Limitation:** Netlify Drop doesn't auto-deploy on changes. You'll need to re-drag the folder each time. For auto-deploys, use Method 2.

---

### Method 2: Netlify Dashboard with GitHub (Recommended for Ongoing Use)

**Step 1:** Create a Netlify account
1. Go to https://app.netlify.com/signup
2. Click **"Sign up with GitHub"**
3. Authorize Netlify to access your repositories

**Step 2:** Create a new site from Git
1. From the Netlify dashboard, click **"Add new site"**
2. Select **"Import an existing project"**
3. Choose **"Deploy with GitHub"**

**Step 3:** Select your repository
1. If you don't see your repo, click **"Configure Netlify on GitHub"** to grant access
2. Find and select your portfolio repository

**Step 4:** Configure build settings
1. **Branch to deploy:** `main`
2. **Base directory:** Leave empty
3. **Build command:** `npm ci && npm run build` (already set in `netlify.toml`)
4. **Publish directory:** `dist` (already set in `netlify.toml`)
5. Click **"Deploy site"**

**Step 5:** Wait for deployment
1. Netlify builds and deploys in 30-60 seconds
2. You'll see "Published" status with a green checkmark
3. Your URL will be something like `https://random-name.netlify.app`

**Step 6:** Rename your site URL (optional)
1. Go to **Site settings** → **General** → **Site details**
2. Click **"Change site name"**
3. Enter a custom name: `ravikiran-portfolio`
4. Your new URL: `https://ravikiran-portfolio.netlify.app`

---

### Method 3: Netlify CLI

**Step 1:** Install the CLI
```bash
npm install -g netlify-cli
```

**Step 2:** Login to Netlify
```bash
netlify login
```
A browser window opens — authorize the CLI.

**Step 3:** Navigate to your project
```bash
cd "C:\Users\rvajjhala\Downloads\Personal Docs\MyProfile"
```

**Step 4:** Deploy a preview
```bash
netlify deploy --dir .
```
This creates a draft/preview URL for you to verify.

**Step 5:** Deploy to production
```bash
netlify deploy --prod --dir .
```

Your site is live at the URL shown in the terminal output.

---

## Setting Up a Custom Domain

If you own a domain (e.g., `ravikiranvajjhala.com`), you can connect it to your deployed site.

### On Vercel

1. Go to your project on Vercel dashboard
2. Click **"Settings"** → **"Domains"**
3. Enter your domain: `ravikiranvajjhala.com`
4. Click **"Add"**
5. Vercel shows you DNS records to add:
   - **Option A:** Change your nameservers to Vercel's (simplest)
   - **Option B:** Add an A record (`76.76.21.21`) and CNAME (`cname.vercel-dns.com`)
6. Go to your domain registrar (GoDaddy, Namecheap, etc.) and add the DNS records
7. Wait 5-30 minutes for DNS to propagate
8. Vercel auto-provisions an SSL certificate (HTTPS)

### On Netlify

1. Go to your site on Netlify dashboard
2. Click **"Domain settings"** → **"Add custom domain"**
3. Enter your domain: `ravikiranvajjhala.com`
4. Click **"Verify"** → **"Add domain"**
5. Netlify shows DNS configuration options:
   - **Option A:** Use Netlify DNS (recommended — click "Set up Netlify DNS" and update nameservers)
   - **Option B:** Add a CNAME record pointing to your Netlify URL
6. Update DNS at your registrar
7. Wait for propagation (usually 5-30 minutes)
8. Netlify auto-provisions an SSL certificate

---

## Updating Your Site After Deployment

### If Connected to GitHub (Auto-Deploy)

Both Vercel and Netlify auto-deploy when you push changes to GitHub:

```bash
# Make your changes to files, then:
git add .
git commit -m "Update projects section"
git push
```

Within 30-60 seconds, your live site is updated. No manual action needed.

### If Using Netlify Drop

1. Make your changes locally
2. Go to https://app.netlify.com/drop again
3. Drag your updated folder
4. It replaces the previous deployment

### If Using CLI

```bash
# Vercel
vercel --prod

# Netlify
netlify deploy --prod --dir .
```

---

## Which Platform Should I Choose?

| Feature | Vercel | Netlify |
|---------|--------|---------|
| Ease of setup | Very easy | Very easy |
| Free tier | 100 deploys/day | 300 build minutes/month |
| Custom domains | Free | Free |
| SSL (HTTPS) | Automatic | Automatic |
| Auto-deploy from GitHub | Yes | Yes |
| Drag & Drop deploy | No | Yes (Netlify Drop) |
| Form handling (built-in) | No | Yes (Netlify Forms) |
| Speed | Very fast (Edge network) | Fast (CDN) |
| Best for | Simplest deployment | If you want built-in forms |

**My recommendation:** Start with **Vercel** if you want the simplest GitHub-connected workflow. Use **Netlify** if you want the drag-and-drop option or plan to use their built-in form handling instead of Formspree.

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Repository not found" when importing | Make sure the repo is public, or grant Vercel/Netlify access to private repos |
| Site shows blank page after deploy | Check that the publish/output directory is `dist` and that the build command ran |
| CSS not loading on deployed site | Hard-refresh (Ctrl+Shift+R). If an old version persists, bump `CACHE_NAME` in `sw.js` and redeploy. |
| Custom domain not working | DNS propagation can take up to 48 hours (usually 5-30 min). Verify records are correct. |
| "Build failed" error | Run `npm ci && npm run build` locally to reproduce. The build only needs Node 20+. |
| Changes not showing after push | Check the deploy logs in Vercel/Netlify dashboard. Ensure you pushed to the `main` branch. |
| Form submissions not arriving | Replace the Formspree placeholder URL with your actual form endpoint |

---

## Quick Reference

```bash
# === First-time setup ===
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main

# === Deploy (CLI) ===
vercel --prod          # Vercel
netlify deploy --prod --dir .   # Netlify

# === Update & redeploy ===
git add .
git commit -m "Your update message"
git push               # Auto-deploys if connected to GitHub
```

---

*Last updated: July 2026*
