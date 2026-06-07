# GEO Digital — Next.js Integration Guide

## Project Structure Generated

```
app/
├── layout.tsx              ← ROOT LAYOUT  — replace your existing app/layout.tsx
├── page.tsx                ← HOMEPAGE     — replace your existing app/page.tsx
├── globals.css             ← ALL STYLES   — replace your existing app/globals.css
├── blog/
│   ├── page.tsx            ← BLOG LISTING — add to your project (stub, wire up Payload)
│   └── [slug]/
│       └── page.tsx        ← BLOG DETAIL  — add to your project (stub, wire up Payload)
components/
├── Header.tsx
├── Hero.tsx
├── StatsStrip.tsx
├── WhyGeo.tsx
├── Services.tsx
├── Strategy.tsx
├── Industries.tsx
├── Resources.tsx
├── FAQ.tsx
├── CTA.tsx
├── Footer.tsx
└── useReveal.ts            ← shared hook (available but inlined per component)
next.config.ts              ← merge with your existing next.config.ts
tsconfig.json               ← merge with your existing tsconfig.json
```

---

## Files to Replace in Your Existing Project

| Generated File          | Action in your project                                          |
|-------------------------|-----------------------------------------------------------------|
| `app/layout.tsx`        | **Replace** — contains all SEO metadata + structured data      |
| `app/page.tsx`          | **Replace** — homepage component tree                          |
| `app/globals.css`       | **Replace** — all design tokens, component styles, responsive  |
| `app/blog/page.tsx`     | **Add** — stub blog listing (wire up Payload)                   |
| `app/blog/[slug]/page.tsx` | **Add** — stub blog detail (wire up Payload)                 |
| All `components/*.tsx`  | **Add** — copy entire components/ folder                       |
| `next.config.ts`        | **Merge** — keep your Payload config, add image domains        |
| `tsconfig.json`         | **Merge** — keep existing, ensure `@/*` path alias exists      |

---

## Route Map After Integration

| URL           | Handler                          | Notes                          |
|---------------|----------------------------------|--------------------------------|
| `/`           | `app/page.tsx`                   | GEO Digital Homepage           |
| `/blog`       | `app/blog/page.tsx`              | Blog listing — wire up Payload |
| `/blog/[slug]`| `app/blog/[slug]/page.tsx`       | Blog detail — wire up Payload  |
| `/admin`      | Payload CMS (existing)           | No change needed               |

---

## Wiring Blog Pages to Payload CMS

In `app/blog/page.tsx`, replace the placeholder with:

```tsx
import { getPayload } from 'payload'
import config from '@payload-config'

const payload = await getPayload({ config })
const { docs: posts } = await payload.find({
  collection: 'posts',
  limit: 20,
  sort: '-createdAt',
})
```

In `app/blog/[slug]/page.tsx`, replace the placeholder with:

```tsx
import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'

const payload = await getPayload({ config })
const { docs } = await payload.find({
  collection: 'posts',
  where: { slug: { equals: slug } },
  limit: 1,
})
if (!docs[0]) notFound()
const post = docs[0]
```

---

## Design Tokens Reference

All design tokens are CSS custom properties set in `globals.css :root`:

```css
--ink         #0b0c0a   /* page background */
--acid        #c9f24e   /* brand accent / CTA */
--cream       #f3f1e6   /* primary text */
--muted       #a3a79a   /* secondary text */
--panel       #16180f   /* card background */
--line        rgba(231,255,160,0.12)  /* border color */
```

Use these in any new Payload-powered pages to stay on-brand.

---

## Notes

- All components are `'use client'` only where needed (canvas, hooks, accordions).
  Static sections are server components by default.
- The `useReveal` pattern uses `IntersectionObserver` — no library dependency.
- The hero canvas animation and sparkline are self-contained in `Hero.tsx`.
- The `--ang` CSS custom property requires `@property` support (Chrome 85+, Safari 16.4+, Firefox 128+).
  A `@media (prefers-reduced-motion: reduce)` fallback disables all animations.
