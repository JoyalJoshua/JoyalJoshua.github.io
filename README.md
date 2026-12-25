# Joyal Joshua — Personal Developer Portfolio

A dark editorial personal developer portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **GSAP + ScrollTrigger**, **Lenis**, and a procedural **Three.js / GLSL WebGL** shader background.

## Features

- Procedural Three.js GLSL WebGL shader background with cursor-reactive lighting, flowing particle field, scroll-linked depth, DPR capping, visibility pause, reduced-motion support, and CSS fallback
- Floating glass navigation bar with active section tracking, smooth scrolling, and accessible mobile menu
- Hero section with GSAP character-by-character reveal, parallax transition, CTAs, and social links
- About section ("Beyond the Code") with abstract monogram centerpiece (no fabricated photo)
- Interactive Five-Ring Skills diagram (hover, click, keyboard navigation, accessible tabs, WCAG Pause/Play control, no fake proficiency percentages)
- Featured Projects showcase with category filtering, bespoke concept artwork (ready for real screenshots), and native accessible `<dialog>` detail modal
- Certifications gallery with honest placeholder slots ready for real PDFs and images under `public/certificates/`
- Education & Technical Exploration timeline
- Currently Exploring constellation grid
- Contact section with accessible `:user-invalid` validation, polite live-region announcements, and honest `mailto:` fallback (or configurable backend endpoint)
- Desktop custom cursor (disabled on touch devices and reduced motion)

## Tech Stack

- **Frontend:** React 19, Vite 6, TypeScript 5.8, Tailwind CSS 4
- **Animation:** GSAP 3 + ScrollTrigger, Lenis smooth scrolling
- **Visuals / 3D:** Three.js with custom GLSL vertex & fragment shaders
- **Icons:** Lucide React
- **Tooling:** ESLint, Prettier, npm

## Local Setup

```bash
npm install
npm run dev
```

Available scripts:

```bash
npm run typecheck      # TypeScript validation
npm run lint           # ESLint check
npm run format:check   # Prettier check
npm run format         # Auto-format src files
npm run build          # Production build to dist/
npm run preview        # Preview the production build locally
```

## Customization Guide

### Update Personal Information & Links
Edit [`src/data/profile.ts`](src/data/profile.ts):
- Update `githubUrl` once your verified GitHub profile URL is confirmed (e.g. `'https://github.com/JoyalJoshua'`). When `null`, the UI safely provides a copy-username button instead of fabricating a URL.
- Update email, LinkedIn URL, location, languages, or bio paragraphs anytime.

### Add or Edit Projects
Edit [`src/data/projects.ts`](src/data/projects.ts):
- Optional real screenshot: save the image in `public/images/` and set `image: '/images/your-screenshot.png'`.
- Verified GitHub link: add `githubUrl: 'https://github.com/...'`.
- Live demo link: add `liveUrl: 'https://...'`.

### Add Real Certificates
1. Save certificate preview images to `public/certificates/images/`.
2. Save original certificate PDFs to `public/certificates/pdfs/`.
3. Update [`src/data/certificates.ts`](src/data/certificates.ts) with the exact verified `title`, `issuer`, `completionDate`, `image`, `pdfUrl`, and optional `verificationUrl`.
4. Set `isPlaceholder: false`.

### Configure the Contact Form
By default, `contactFormEndpoint` in [`src/data/profile.ts`](src/data/profile.ts) is `null`, so submitting validates inputs and opens a pre-filled `mailto:` draft to `joyaljoshuajj25@gmail.com`.

To enable direct HTTP submissions:
1. Create an endpoint with Formspree, Web3Forms, or your own backend API.
2. Set `contactFormEndpoint` in `src/data/profile.ts` to that endpoint URL.

## Deploying to Vercel

1. Push this project to a Git repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**.
