# Le HeadHunter

Modern bilingual (English / French) marketing site for Le HeadHunter — recruitment for mining, manufacturing, and heavy industry.

Built with **Next.js 15** (App Router), **TypeScript**, and **Tailwind CSS**.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You will be redirected to `/en`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run lint` | ESLint |

## Project structure

```
src/
  app/
    layout.tsx              # Root layout, fonts, metadata
    page.tsx                # Redirects / → /en
    [lang]/
      layout.tsx            # Header + footer shell
      page.tsx              # Home
      about/page.tsx
      mining/page.tsx
      manufacturing/page.tsx
      heavy-industry/page.tsx
      for-clients/page.tsx
      for-candidates/page.tsx
      career-services/page.tsx
      contact/page.tsx
  components/
    pages/                  # Page-level sections
    site/                   # Header, footer, logo, shared UI
  content/
    site.ts                 # All EN + FR copy and helpers
  lib/
    cn.ts                   # className helper
public/
  media/                    # Photos + hero video
  favicon.svg
  og.jpg
```

## Languages

Routes are prefixed with the locale:

- English: `/en`, `/en/about`, …
- French: `/fr`, `/fr/about`, …

Switch language with the **EN / FR** control in the header.

## Contact form

The contact form validates locally, then opens the visitor’s email client addressed to `info@leheadhunter.ca` (mailto). No server-side mail is configured.

## Deploy

Any Node host works (Vercel, Netlify, etc.):

```bash
npm run build
npm start
```

Or connect the repo to Vercel and deploy with the default Next.js settings.
