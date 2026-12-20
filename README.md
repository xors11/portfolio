# Mabbu Trilok — Personal Portfolio

An editorial, handcrafted personal portfolio for **Mabbu Trilok** — AI/ML Engineer & Product Builder, based in Visakhapatnam, India.

## Stack
- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** (`#101010` / `#181818` / `#F2F0E9` / `#A1A1A1` / `#303030` / `#FF6B35`)
- **Space Grotesk**, **Manrope**, **JetBrains Mono**
- **Framer Motion** (restrained reveal choreography, lightbox, mobile drawer)
- **Lenis** + **GSAP ScrollTrigger** (smooth scrolling honoring reduced-motion)
- **Three.js** (lazy-loaded interactive wireframe globe for *Ocean Blue*)
- **React Router DOM** (dedicated `/work/:slug` case-study views + 404 route)

## Local Development

```bash
npm install
npm run dev
```

Production build & preview:

```bash
npm run build
npm run preview
```

## Content & Assets

Centralized data lives in `src/data/`:
- `siteConfig.ts` — identity, location, verified social profiles, education, highlights, API handles
- `projects.ts` — Fitzer, Ocean Blue, Symbiosys Technologies project, and Future Interns ML systems
- `experience.ts` — Symbiosys Technologies & Future Interns
- `skills.ts` — typographic toolkit index
- `achievements.ts` — documentary milestone photography metadata & certifications

Optimized WebP photography lives under `public/images/`:
- `public/images/trilok-portrait.webp`
- `public/images/achievements/iit-bombay.webp`
- `public/images/achievements/raghu-hackathon.webp`
- `public/images/achievements/samartha-hackathon.webp`
- `public/images/achievements/ide-bootcamp.webp`
- `public/images/experience/symbiosys-technologies.webp`

Résumé PDF: `public/resume/Mabbu_Trilok_Resume.pdf`

## Verified Profiles
- LinkedIn: https://www.linkedin.com/in/mabbu-trilok-341456330
- GitHub: https://github.com/xors11
- LeetCode: https://leetcode.com/u/Trilok_11/
- Email: 3lokmabbu@gmail.com

## Optional Environment Variables
See `.env.example`. Set `VITE_CONTACT_ENDPOINT` (e.g. Formspree) to enable live form delivery; when unset, the form transparently directs visitors to copy your email or open a pre-filled `mailto:` draft instead of simulating success.
