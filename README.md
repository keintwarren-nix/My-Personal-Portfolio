# Keint Warren J. Poliquit — Personal Developer Portfolio

## i. Short Description

Personal developer portfolio built for the **Mata Technologies "Skills Showcase Challenge – Web Development Intern."** The experience uses four zoom-linked environments for my introduction, skills, projects, and contact details, alongside my portrait gallery, downloadable resume (`Poliquit_Resume.pdf`), education, certifications, and GitHub repositories.

---

## ii. Technologies Used

- **Frontend:** React 18, Vite 6, JavaScript (JSX)
- **Styling:** CSS Custom Properties (`tokens.css`, `global.css`) + modular component stylesheets with light and dark themes
- **Animation & Motion:** Panel-specific CSS zoom transitions, responsive navigation, and reduced-motion support
- **Icons & Fonts:** Lucide React, Google Fonts (`Playfair Display`, `Inter`, `JetBrains Mono`)
- **APIs & Hosting:** GitHub REST API (session-cached), configured for **Vercel** (`vercel.json`)

---

## iii. Setup Instructions

```bash
# 1. Clone the repository
git clone https://github.com/keintwarren-nix/My-Personal-Portfolio.git
cd My-Personal-Portfolio

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build locally
npm run preview
```

### Deploying to Vercel

1. Push your code to the `main` branch on GitHub (`https://github.com/keintwarren-nix/My-Personal-Portfolio.git`).
2. Open [Vercel](https://vercel.com) → **Add New Project** → import `keintwarren-nix/My-Personal-Portfolio`.
3. Vercel automatically detects **Vite** via `vercel.json` (`npm run build` → `dist/`, with SPA rewrites enabled).
4. Click **Deploy**, then copy your generated `https://*.vercel.app` URL into Section **iv** below.

---

## iv. Live Deployed Website (Required)

- **Live Demo:** `TODO: Paste your deployed Vercel URL here (e.g., https://my-personal-portfolio.vercel.app)`

---

## v. Screenshots (Optional)

> Replace or expand these captures once deployed to Vercel.

- **Hero & Transparent Header:** `TODO: Add deployed Hero screenshot`
- **About Me & Photo Gallery:** `TODO: Add deployed About Me screenshot`
- **Timed Card Opening Project Gallery (CipherQuest):** ![CipherQuest Lobby](src/assets/projects/cipherquest-1.png)
- **SmartTrav Preview:** ![SmartTrav Preview](src/assets/projects/smarttrav-1.png)
- **PhotoFlex Moodboard Preview:** ![PhotoFlex Preview](src/assets/projects/photoflex-1.png)

---

## Features & Motion Notes

- **Four-level navigation:** Zoom in/out between About, Skills, Portfolio, and Contact, or jump directly with the level controls.
- **Panel identities:** Neo-brutalist About, editorial Skills, bento-grid Portfolio, and an illustrated, game-interface-inspired Contact panel.
- **Theme switcher:** Persists the selected theme in `localStorage`, respects `prefers-color-scheme`, and applies before first paint in `index.html`.
- **Contact form:** Validates required details and opens a prefilled email in the visitor's configured mail app.
- **Selected GitHub Repositories:** Fetches live metadata for `PAWPAW`, `Princess Clash`, `AquaHaven`, `CipherQuest`, `Smart Trav Plan`, and `PhotoFlex` with `sessionStorage` caching.
- **Accessibility & Reduced Motion:** Semantic landmarks, `44px+` interactive hit targets, focus-trapped mobile drawer, and instant state fallback under `prefers-reduced-motion`.
