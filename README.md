# Marvels Academy School — website

A single-page marketing site for **Marvels Academy School**, a pre-school in
Mpererwe, Kampala. Built to turn admissions curiosity into a phone call,
WhatsApp message, or visit.

**Stack:** [Astro](https://astro.build) · [Tailwind CSS v4](https://tailwindcss.com)
(via the Vite plugin) · static output, deploy-ready for **Cloudflare Pages**.

---

## Quick start

```bash
npm install      # install dependencies
npm run dev      # local dev server → http://localhost:4321
npm run build    # production build → ./dist
npm run preview  # preview the production build locally
```

Requires Node 18.20+ (Node 20/22/24 recommended).

---

## ✏️ Things to confirm / customise

### 1. Confirm the placeholder age ranges (important)
The four programme age ranges are **placeholders**. Open
[`src/data/site.ts`](src/data/site.ts) and edit the `age` field for each entry in
the `programs` array. Each one is flagged with a `// TODO(client): confirm age range`
comment:

```ts
export const programs = [
  { name: "Crèche / Baby Care", age: "3 months – 1 year", /* TODO confirm */ ... },
  { name: "Pre-School",         age: "2 – 3 years",        /* TODO confirm */ ... },
  { name: "Nursery",            age: "3 – 5 years",        /* TODO confirm */ ... },
  { name: "Day & Boarding Care",age: "From 4 years",       /* TODO confirm */ ... },
];
```

### 2. Contact details
All phone numbers, WhatsApp, email, address and map coordinates live in one
place — [`src/data/site.ts`](src/data/site.ts). Edit there and every section,
the map and the footer update together.

---

## 🖼️ Swapping the logo and photos

All brand assets live in `src/assets/` and are optimised at build time (resized,
converted to modern formats, responsive `srcset`) by Astro's image pipeline.

### Logo / crest
- Original logo: `src/assets/brand/logo.jpg`
- The site uses a **cropped circular crest**: `src/assets/brand/logo-crest.png`
  (square, centred on the medallion — used in the nav, hero and footer).
- To replace it, drop a new square image at `src/assets/brand/logo-crest.png`
  (keep it roughly square; it is displayed as a circle).

### Photos
- Photos live in `src/assets/photos/` as `photo-1.jpg … photo-8.jpg`.
- **To swap a photo:** replace the file with the same name — no code changes
  needed.
- **To add/remove gallery photos:** import the file and edit the `gallery` array
  in [`src/components/Gallery.astro`](src/components/Gallery.astro).
- The **hero** photo is set in `src/components/Hero.astro` (`photo-3.jpg`); the
  **Why us** photo is in `src/components/WhyUs.astro` (`photo-8.jpg`).

> Use real, landscape-friendly photos for the hero (≈16:10). Gallery images can
> be any orientation — the masonry grid adapts.

---

## 🎨 Design notes

- **Palette** is sampled directly from the school crest and defined as theme
  tokens in [`src/styles/global.css`](src/styles/global.css) (`--color-ink`,
  `--color-navy`, `--color-copper`, `--color-terracotta`, `--color-parchment`,
  `--color-sand`).
- **Type:** Fraunces (display) + Hanken Grotesk (body), self-hosted via
  `@fontsource` — no external font CDN.
- **Signature element:** the *welcome arch* — a copper arc that crowns the hero
  and recurs above each section heading, carrying the "welcomed at the gate"
  idea. All motion is disabled under `prefers-reduced-motion`.

---

## 🚀 Deploy to Cloudflare Pages

This is a **static** site (`output: 'static'`), so any static host works.

### Option A — Git integration (recommended)
1. Push this repo to GitHub/GitLab.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Every push to the production branch redeploys.

### Option B — Direct upload with Wrangler
```bash
npm run build
npx wrangler pages deploy dist --project-name=marvels-academy
```

Caching and security headers are configured in [`public/_headers`](public/_headers).

> After choosing a final domain, update `site` in
> [`astro.config.mjs`](astro.config.mjs) so canonical/OG URLs are correct.
