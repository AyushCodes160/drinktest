# Simply Nogh landing page

Scroll-driven 3D landing page for Simply Nogh, all-in-one liquid nutrition.
React 19 · Tailwind CSS v4 · Framer Motion · React Three Fiber + drei · postprocessing · Lenis.

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # production build in dist/
```

## Customize
- **Brand, copy, ingredients, reviews, pre-order packs:** `src/config.js`
- **Palette & type:** `@theme` block in `src/index.css` (obsidian/graphite canvas, Titanium Frost, golden-cream `--color-accent`, cyan `--color-accent-2` for nutrient stats; Archivo for display)
- **Bottle:** `src/three/BottleStory.jsx` (silhouette, soft-touch material, collar, ridged cap, wordmark texture drawn at runtime); lighting in `src/three/Studio.jsx`
- **Cream vortex:** `src/three/CreamVortex.jsx` (ribbon paths and the cream shader)
- **Scroll story:** sections marked `data-story="0..3"` are the waypoints. `BOTTLE_BEATS` (twist, pop, ribbon, widen, retract, drop, shut, settle), the camera path, the bottle's turn and per-device `LAYOUTS` live in `src/three/story.js`. On phones/tablets the bottle docks into the page's open gaps (`data-stage`); on desktop it lands beside the pre-order card.
- **Pre-orders:** see [Pre-orders](#pre-orders) below

## Pre-orders

The form in `src/components/FinalCTA.jsx` posts to `api/preorder.js`, which reserves a pack per email (no payment). Re-submitting the same email switches the pack. Packs and prices come from `PREORDER` in `src/config.js`.

- **Local dev:** `npm run dev` serves the API too. Without `DATABASE_URL`, reservations go to `.preorders.local.json` (git-ignored).
- **Database:** add Neon Postgres to the Vercel project (Storage → Neon); it sets `DATABASE_URL`. The `preorders` table is created on first request. View or export it in the Neon console.
- **Bot protection:** Vercel BotID (`botid`) checks every submission invisibly: `initBotId` in `src/main.jsx`, `checkBotId` in `api/preorder.js`. It always passes in local dev, and `curl` against the deployed API is treated as a bot.
- **Pre-order alerts:** set `RESEND_API_KEY` and `PREORDER_NOTIFY_EMAIL` (the brand inbox). That inbox gets an email for every new or changed pre-order, with Reply-To set to the customer. Until a domain is verified in Resend, `PREORDER_NOTIFY_EMAIL` must be the email the Resend account was created with. Without a database, these emails are the only record of pre-orders.
- **Confirmation email (optional):** set `RESEND_API_KEY` and `PREORDER_FROM_EMAIL` (e.g. `Simply Nogh <hello@simplynogh.com>`, on a domain verified in Resend). One email per address, on first reservation.
- To use these locally, run `vercel env pull .env.local`.

## Before launch
- Fill in `LEGAL` in `src/config.js` (company name, address, FSSAI number, contact, grievance officer, delivery area). Until then `/privacy` and `/terms` show a Draft banner with the blanks highlighted. Have the text reviewed.
- Testimonials in `config.js` are placeholders and the section is hidden (`SHOW_REVIEWS`); replace them with real, attributable reviews before turning it on.
- The share image is `public/og.jpg` (1200×630); the link-preview tags in `index.html` point at simplynogh.com, so update them if the domain changes.
- In the Vercel dashboard, enable **Analytics** for the project so visit stats start recording.
- Nutrition numbers and claims are sample copy; have them checked against your actual formula and label rules.

## Deploy

It's a static site: `npm run build` outputs plain files to `dist/`.

**Vercel:** import this repo at vercel.com/new. It auto-detects Vite (build `npm run build`, output `dist`).
**Netlify:** import the repo; build command `npm run build`, publish directory `dist`.
