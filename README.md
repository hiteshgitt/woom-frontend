# wooom-sandbox

Isolated styling + prototyping sandbox for wooom. Completely disconnected from the live `wooom-wellness` Vercel project.

## Purpose

Port Claude Design prototypes (news home, article, new retreat style, category page) into a working Next.js environment so they can be iterated on, reviewed, and eventually either promoted into the live wooom project or thrown away.

## What's in scope

- Next.js 16 (App Router, SSR)
- Tailwind CSS v4 (CSS-first config in `src/app/globals.css`)
- Cormorant Garamond + Jost fonts (via `next/font/google`)
- wooom color tokens (earth / purple / green / neutral / warm — 12 steps each)
- Framer Motion for animations
- Mock content as TypeScript objects — **no database, no CMS, no env vars**

## What's NOT in scope

- Payload CMS
- Supabase
- Vercel Blob
- Analytics, cookie consent, CSP headers
- Auth, payments, email

## Routes

| Route | Purpose |
|-------|---------|
| `/` | News home prototype |
| `/article/[slug]` | Article prototype |
| `/retreat/[slug]` | New retreat style prototype |
| `/category/[slug]` | Category page prototype |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
