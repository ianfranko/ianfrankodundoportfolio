# Ian Frank Odundo — Portfolio

A world-class personal portfolio for Ian Frank Odundo — Digital Marketing Manager, Full-Stack Developer & Product Designer.

Dark, techy, and bold. Built with **Next.js 16, React 19, Tailwind CSS v4, and Framer Motion**. Fully static — deploys anywhere in one click.

## Sections

- **Hero** — animated headline with rotating roles + terminal cursor
- **Tech marquee** — the working stack, scrolling
- **Impact metrics** — count-up stats (KES 35M+, 130+ videos/mo, 75% sales lift, 40+ schools)
- **About** — narrative + Builder / Grind / Explorer pillars
- **Experience** — animated vertical timeline
- **Projects** — featured spotlights (Sauti, WANAC, House of Maji AI) + grid
- **Skills** — categorized toolkit, education & certifications
- **Contact** — email, phone, socials

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

The site prerenders to fully static HTML — no server required.

## Deploy

**Vercel (recommended):** push to GitHub, import the repo at [vercel.com/new](https://vercel.com/new). Zero config.

**Netlify:** build command `npm run build`, publish directory `.next` (or use `@netlify/plugin-nextjs`).

## Editing content

All content lives in one file — **`src/lib/data.ts`**. Edit profile, metrics, experience, projects, and skills there; every section updates automatically.

- Replace the CV download: swap `public/Ian-Frank-Odundo-CV.pdf`.
- Update social links + the canonical domain in `src/lib/data.ts` (`profile.socials`) and `src/app/layout.tsx` (`siteUrl`).
