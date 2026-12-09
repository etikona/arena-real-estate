# Arianiti Real Estate — website

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · GSAP · bilingual SQ/EN.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Edit content
Everything lives in `data/site.ts`: business info, SQ/EN copy, and property listings.
Images are in `public/images/`.

## To confirm with the client before launch
- Business name: brief says "ARIANITI/ARINA"; one listing photo is watermarked "ARENA REAL ESTATE".
- Email (the brief's email field contained part of the address) — set `site.email`.
- Domain — set `site.url` (used for canonical, sitemap, OG, schema).
- Real listings: type, rent/sale, price, area, rooms. Current 4 listings are SAMPLES built from supplied photos and are labelled as such on the site.
- Services list in the About section.

## Contact form
No backend is configured: the form validates, then opens WhatsApp with the message pre-filled.
To email leads instead, add a route handler (e.g. Resend/Formspree) in `app/api/contact/route.ts`.
