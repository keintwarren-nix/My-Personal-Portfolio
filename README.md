# Keint Warren J. Poliquit — Personal Developer Portfolio

## i. Short Description

Personal developer portfolio built for the **Mata Technologies "Skills Showcase Challenge – Web Development Intern."** It presents my background, interactive photo gallery, technical toolkit, featured projects with a GSAP-powered **Timed Card Opening** gallery, selected GitHub repositories, academic timeline, certifications, downloadable resume (`Poliquit_Resume.pdf`), and contact section.

---

## ii. Technologies Used

- **Frontend:** React 18, Vite 6, JavaScript (JSX)
- **Styling:** CSS Custom Properties (`tokens.css`, `global.css`) + modular component stylesheets (`#002D37` / `#FEF0DD` / `#F7A724` Light mode; `#101F22` / `#243A3D` / `#F7A724` Dark mode)
- **Animation & Motion:** GSAP (`gsap` + `@gsap/react`), Promise-based `animate(target, duration, properties)` choreography, `IntersectionObserver`, and HTML5 Canvas particles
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

- **Theme Switcher:** Persists Light (`#002D37` / `#FEF0DD` / `#F7A724`) and Dark (`#101F22` / `#243A3D` / `#F7A724`) modes in `localStorage`, respects `prefers-color-scheme`, and applies before first paint in `index.html`.
- **Signature Timed Card Opening Gallery:** Coordinates GSAP `animate()` Promises and `Promise.all()` to compress neighboring cards, unmask previews, stagger details at 30ms intervals, update `#slide-numbers`, and support `Esc` + keyboard focus return.
- **Selected GitHub Repositories:** Fetches live metadata for `PAWPAW`, `Princess Clash`, `AquaHaven`, `CipherQuest`, `Smart Trav Plan`, and `PhotoFlex` with `sessionStorage` caching.
- **Accessibility & Reduced Motion:** Semantic landmarks, `44px+` interactive hit targets, focus-trapped mobile drawer, and instant state fallback under `prefers-reduced-motion`.
