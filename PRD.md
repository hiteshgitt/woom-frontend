# Wooom Sandbox — PRD

## 1. Overview

Isolated prototyping environment for wooom. Fully disconnected from the live `wooom-wellness` project. Used to validate visual designs (from Claude Design, Figma, or free-hand experimentation) before promoting them into production.

**Not for production.** No deployment target. Local dev only.

---

## 2. Context

- **Live wooom site:** Next.js 16 + Payload CMS + Supabase, deployed at [wooom.is](https://www.wooom.is)
- **Phase 2 vision** (per `../wooom/.claude/CLAUDE.md`): expand wooom into a bilingual news / editorial content platform
- **This sandbox:** free-floating workspace to test Phase 2 page designs without risking the live site

The live wooom project has grown real dependencies — Payload CMS, Supabase data, live domain, analytics, email delivery, GDPR consent. Touching it to try visual ideas is high-risk. This sandbox lets visual exploration happen in a zero-stakes context.

---

## 3. Goals

- Visually faithful implementations of Claude Design / Figma prototypes
- Zero risk to `wooom-wellness` (Vercel, Supabase, domain, email)
- Sub-5s iteration loop (Turbopack hot reload)
- Clean promotion path: if a prototype ships, port it to the wooom repo as a separate task

---

## 4. Non-Goals

- No database, no CMS, no auth, no payments, no analytics, no emails
- Not bilingual (English only — keeps prototypes simple)
- Not deployed — local dev only, no Vercel link
- Not SEO-optimized (no sitemap, robots, canonical tags, OG images)
- No accessibility certification — basic semantic HTML only

---

## 5. Scope

### Pages (placeholders in place)

| Route | Purpose | Status |
|-------|---------|--------|
| `/` | News home prototype | Placeholder |
| `/article/[slug]` | Article prototype | Placeholder |
| `/retreat/[slug]` | New retreat style prototype | Placeholder |
| `/category/[slug]` | Category page prototype | Placeholder |

### Content

Mock data as TypeScript objects under `src/content/` once needed. No external data source.

### Design System (ported from wooom)

- **Colors:** earth / purple / green / neutral / warm — 5 scales × 12 steps
- **Fonts:** Cormorant Garamond (heading, 500, -2% tracking) + Jost (body, 300, 18px)
- **Tailwind utilities:** `font-heading`, `font-body`, `text-earth-*`, `bg-earth-*`, `border-neutral-*`, etc.

---

## 6. Tech Stack

| Layer | Tool |
|-------|------|
| Framework | Next.js 16.2.4 (App Router, SSR) |
| Language | TypeScript strict |
| Styling | Tailwind CSS v4 (CSS-first config in `src/app/globals.css`) |
| Animation | Framer Motion 12 |
| Package manager | npm |
| Dev port | 3500 (distinct from wooom's 3402) |

---

## 7. File Structure

```
wooom-sandbox/
├── .claude/
│   └── CLAUDE.md                  Project instructions for Claude Code
├── src/
│   └── app/
│       ├── globals.css            Color tokens + @theme config
│       ├── layout.tsx             Fonts + html shell
│       ├── page.tsx               News home prototype
│       ├── article/[slug]/page.tsx
│       ├── retreat/[slug]/page.tsx
│       └── category/[slug]/page.tsx
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
├── .gitignore
├── README.md
└── PRD.md                         (this file)
```

---

## 8. Success Criteria

- All four prototype pages render with visual fidelity to their Claude Design source
- Each page is screenshot-reviewable against the Figma / Claude Design artifact
- Code can be lifted into `DevStudio/Projects/wooom/` with minimal rework when a prototype is ready to ship

---

## 9. Technical Notes

- **Tailwind v4 `@theme inline`:** values are inlined into generated utilities rather than emitted as runtime CSS variables. Use `font-heading` not `font-[family-name:var(--font-heading)]`.
- **No CSP, no analytics scripts** — external resources load freely
- **Dev server:** `npm run dev -- -p 3500` (port 3500 kept distinct from wooom's 3402)
- **Preview config:** `wooom-sandbox` entry lives in `../wooom/.claude/launch.json` for the current session; a standalone copy also exists at `.claude/launch.json` for when this folder is opened directly

---

## 10. Current Status — 2026-04-23

- Scaffold complete: 364 packages installed, 0 vulnerabilities
- Dev server verified at http://localhost:3500
- Four placeholder routes return 200 with Cormorant headings and correct color tokens
- **Pending:** port Claude Design prototypes (HTML files + live artifact links)

---

## 11. Ownership & Stakeholders

- **Heiddi** — solo
- No backend team, no external stakeholders
- No Raggi / Jay coordination — this is a sandbox, not a product

---

## 12. Out-of-scope reminders

- This is NOT `wooom-wellness`
- Do NOT wire up Payload, Supabase, Vercel Blob, GTM, CookieHub, CSP headers, Resend, or any external service
- Do NOT deploy this anywhere under the wooom Vercel team
- If a prototype is ready to ship, promote it as a separate work item in the wooom repo
