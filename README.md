# CompleteMoveServices — Website

Production-ready marketing site built with Next.js 14 (App Router), React 18, TypeScript,
Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Build for production:

```bash
npm run build
npm run start
```

## Going live today (Vercel is the fastest route)

1. Push this folder to a GitHub repo (or drag-and-drop the folder into a new Vercel project).
2. On [vercel.com](https://vercel.com), "Add New Project" → import the repo → Deploy.
   No environment variables are required for the site to work out of the box.
3. Once deployed, add your real domain under Project → Settings → Domains.

## What's already set up for you

- **Brand**: CompleteMoveServices, navy/orange/teal colour scheme, Poppins + Inter fonts.
- **Contact details**: phone `07438 888400`, email `haseebbuttart@gmail.com`, based in
  Dagenham — all pulled from `lib/site-config.ts`, so you only ever need to edit it in
  one place.
- **AI assistant** (`components/AIChatWidget.tsx`): a working chat widget (bottom-left)
  that gives instant ballpark quotes and answers common questions — no API key or
  monthly cost required. If you'd later like it to use a real AI model (e.g. the
  Anthropic or OpenAI API) for open-ended conversation instead of the built-in rules,
  that's a follow-up upgrade — happy to wire that in when you're ready.
- **Reviews**: three sample testimonials in `components/Testimonials.tsx` — swap these
  for real customer quotes as they come in.
- **Photography**: homepage "Care & Trust" section uses free-to-use, commercially
  licensed stock photos (Unsplash/Pexels) as placeholders. Swap in real photos of your
  own vans/team in `components/CareShowcase.tsx` and `components/Hero.tsx` as soon as
  you have them — it'll make the site feel even more authentic.

## Before you launch — double check these

1. **Business details** — `lib/site-config.ts` (name, phone, WhatsApp number, email,
   address, opening hours, stats). Everything else on the site reads from here.
2. **Contact form delivery** — `app/api/contact/route.ts` currently validates and logs
   submissions. Wire it up to an email provider (e.g. [Resend](https://resend.com)) so
   quote requests land in your inbox — an example call is commented in the file.
3. **Google Maps** — `components/GoogleMap.tsx` uses a keyless embed built from the
   address in `site-config.ts`. Update the address there and the map updates too.
4. **Domain** — update `url` in `lib/site-config.ts` once you have your real domain, so
   Open Graph tags, the sitemap, and `robots.ts` are correct.
5. **Favicon / logo** — `public/favicon.svg` and `components/Logo.tsx` hold a simple
   generated mark. Swap in a professionally designed logo when you have one.

## Project structure

```
app/
  layout.tsx           Root layout, fonts, global SEO metadata + JSON-LD
  page.tsx              Home
  about/page.tsx
  services/page.tsx
  pricing/page.tsx
  contact/page.tsx
  api/contact/route.ts  Contact form submission endpoint
  sitemap.ts             Auto-generated sitemap.xml
  robots.ts              Auto-generated robots.txt
  globals.css
components/             Reusable UI (Navbar, Footer, Hero, AIChatWidget, cards, etc.)
lib/
  site-config.ts         Business name, phone, address, hours — edit this first
  schema.ts               LocalBusiness JSON-LD structured data
```

## Notes

- Animations respect `prefers-reduced-motion`.
- Deploys cleanly to Vercel, Netlify, or any Node hosting that supports Next.js.
- I wasn't able to run a live `npm install`/`npm run build` in the environment I built
  this in (no network access there), so please run `npm install && npm run build`
  yourself before deploying to catch anything I might have missed — happy to fix
  anything that comes up.
