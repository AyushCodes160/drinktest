# Simplynogh landing page

Scroll-driven 3D landing page for Simplynogh, *the complete meal*: a meal shake in a pouch (400 kcal, 30 g protein, 27 vitamins and minerals per serving; add water and shake).
React 19 · Tailwind CSS v4 · Framer Motion · React Three Fiber + drei · postprocessing · Lenis.

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # production build in dist/
```

## Customize
- **Brand, copy, ingredients, nutrition, reviews, pre-order packs:** `src/config.js`. Product facts come only from the packaging and the founder's nutrition table; the comment above `SERVING` lists what is still unconfirmed (serving size, net quantity, water amount, flavour, full ingredient order, allergens, the other 22 micronutrients).
- **Palette & type:** `@theme` block in `src/index.css` (label cream paper, olive-black ink, stamp red, the pouch's chocolate and gold; Archivo for everything, Courier Prime for batch numbers and notes, Caveat only for "The complete meal" on the 3D pouch). The perforated `stamp` utility draws the postage-stamp card edges.
- **Lighting:** `src/three/Studio.jsx` (soft studio panels plus two tall strip lights for the satin highlights)
- **Scroll story:** sections marked `data-story="0..3"` are the waypoints (hero, why it works, ingredients, pre-order). The nutrition and bear sections have solid backgrounds, so the pouch passes behind them. The pouch's pose (`POSE`: turn, tilt, pitch), the camera path and per-device `LAYOUTS` live in `src/three/story.js`. On phones/tablets the pouch docks into the page's open gaps (`data-stage`); on desktop it lands beside the pre-order card.
- **Pouch:** `src/three/PouchStory.jsx` builds the pillow-pouch shape; `src/three/pouchArt.js` redraws the front and back artwork on canvases (colour plus a roughness/metalness map for the gold foil). Product facts, ingredients and packs come from `src/config.js`.
- **Pre-orders:** see [Pre-orders](#pre-orders) below
- **Phones (under 768px):** the pouch sits on a printed postmark (drawn in the 3D scene, phones and tablets only), rises in once the scene loads and leans into fast scrolls. The "enough" cards are a swipe rail, the ingredients an accordion (under 640px), the menu a full-screen sheet, and a pre-order bar (`src/components/MobileReserveBar.jsx`) appears once the hero's button scrolls away. Phones and tablets render the 3D scene only while the pouch is on screen.

## Pre-orders

The form in `src/components/FinalCTA.jsx` posts to `api/preorder.js`, which reserves a pack per email (no payment). Re-submitting the same email switches the pack. Packs and prices come from `PREORDER` in `src/config.js`.

- **Local dev:** `npm run dev` serves the API too. Without `DATABASE_URL`, reservations go to `.preorders.local.json` (git-ignored).
- **Database:** add Neon Postgres to the Vercel project (Storage → Neon); it sets `DATABASE_URL`. The `preorders` table is created on first request. View or export it in the Neon console.
- **Bot protection:** Vercel BotID (`botid`) checks every submission invisibly: `initBotId` in `src/main.jsx`, `checkBotId` in `api/preorder.js`. It always passes in local dev, and `curl` against the deployed API is treated as a bot.
- **Pre-order alerts:** set `RESEND_API_KEY` and `PREORDER_NOTIFY_EMAIL` (the brand inbox). That inbox gets an email for every new or changed pre-order, with Reply-To set to the customer. Until a domain is verified in Resend, `PREORDER_NOTIFY_EMAIL` must be the email the Resend account was created with. Without a database, these emails are the only record of pre-orders.
- **Confirmation email (optional):** set `RESEND_API_KEY` and `PREORDER_FROM_EMAIL` (e.g. `Simplynogh <hello@simplynogh.com>`, on a domain verified in Resend). One email per address, on first reservation.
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
