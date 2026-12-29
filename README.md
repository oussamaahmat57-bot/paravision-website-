# ParaVision Official Website

Modern, responsive, multi-page website for **ParaVision** — an AI-powered medical diagnostic support initiative combining artificial intelligence, computer vision, and digital microscopy to support the detection of malaria and intestinal parasites.

> **Tagline:** *Smarter Diagnostics. Healthier Communities.*

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 6** (relative asset base `./` for portable static hosting)
- **Tailwind CSS 3**
- **Framer Motion** (reduced-motion aware transitions)
- **Lucide React** (iconography)
- **Recharts** (interactive WHO data visualisations)
- **React Router (`HashRouter`)** (zero server-rewrite routing for GitHub Pages and static hosts)

## Prerequisites

- **Node.js 18+** (LTS recommended) and **npm**
- **Git**

## Getting Started (For Collaborators / Third Parties)

```bash
# 1. Clone the repository
git clone https://github.com/oussamaahmat57-bot/paravision-website-.git
cd paravision-website-

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173`).

### Windows PowerShell Note

If PowerShell blocks `npm` scripts with a `PSSecurityException`, run `npm.cmd` instead:

```powershell
npm.cmd install
npm.cmd run dev
```

## Build & Preview Production Bundle

```bash
npm run build      # Type-checks with tsc -b and outputs static files to dist/
npm run preview    # Serves dist/ locally to verify the production build
```

## Project Structure

```text
├── public/
│   ├── favicon.svg          # ParaVision brand mark
│   └── images/              # Scientific & HealthTech imagery
├── src/
│   ├── components/          # Reusable UI, Navbar, Footer, diagrams, hero preview
│   ├── data/siteData.ts     # Centralized copy, WHO stats, team, tech & research data
│   ├── pages/               # All 9 application pages
│   ├── App.tsx              # HashRouter route definitions
│   ├── index.css            # Global styles & Tailwind layers
│   └── main.tsx             # React entry point
├── index.html               # HTML shell, fonts & SEO metadata
├── tailwind.config.js       # Brand color tokens & typography
└── vite.config.ts           # Vite build configuration
```

## Pages Included

1. **Home (`/`)** — Editorial hero with interactive microscopy preview, recognition strip, introduction, verified WHO stats, 6 capability cards, 4-step workflow preview, technology preview, awards highlight, and CTA band.
2. **About Us (`/#/about`)** — Initiative overview, problem context, mission & vision, and guiding principles.
3. **The Problem (`/#/problem`)** — Verified WHO malaria, soil-transmitted helminth, and African health workforce data visualisations plus five systemic challenges.
4. **Our Solution (`/#/solution`)** — Six core capabilities with transparent status labels and the four-step **How It Works** workflow diagram.
5. **Our Technology (`/#/technology`)** — Interactive end-to-end **System Architecture Diagram** plus role cards for Huawei Ascend 310B4, Orange Pi AIPro, MindSpore, Huawei ModelArts, openEuler, Computer Vision, Deep Learning, and Digital Microscopy.
6. **Impact & Achievements (`/#/impact`)** — Huawei ICT Competition Global Grand Prize (Innovation Track), Nigeria National First Place, and Africa Regional Second Place, plus transparent placeholder cards for progress, model performance, healthcare impact, partnerships, and milestones.
7. **Our Team (`/#/team`)** — Filterable directory across leadership, AI/ML, hardware/embedded systems, software development, and research/technical mentors using clearly marked placeholders.
8. **Research & Innovation (`/#/research`)** — Six research pillars plus publication/documentation/validation cards.
9. **Contact & Partnerships (`/#/contact`)** — Six selectable enquiry categories and a validated contact form.

## Deploying to Live Hosting

Because this project uses Vite with `base: './'` and `HashRouter`, it deploys cleanly to any static host:

- **GitHub Pages (via GitHub Actions):** Create a workflow that runs `npm ci && npm run build` and publishes `./dist`.
- **Vercel / Netlify:** Import the GitHub repository; auto-detected preset is **Vite**, build command is `npm run build`, output directory is `dist`.

## Before Public Launch

- Update placeholder content (team profiles, institutional contact email, partner notices, publications, and validated metrics) in `src/data/siteData.ts`.
- Connect the contact form in `src/pages/ContactPage.tsx` to a real form/email backend (e.g., Formspree, Resend, or an institutional API).
- All repository clone links in this README are configured for `https://github.com/oussamaahmat57-bot/paravision-website-.git`.
