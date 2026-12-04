# Digitech Solutions — Marketing Website

Production-oriented static marketing site for **Digitech Solutions**, a Lahore-based digital marketing and software agency.

**Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4, `output: "export"` for static hosting.

## Windows setup (edit locally)

1. **Install Node.js LTS** (includes npm): download the **LTS** Windows installer from [https://nodejs.org](https://nodejs.org) and run it (leave “Add to PATH” enabled).
2. **Get the project folder** — unzip the source archive, or clone the repo with Git.
3. Open **PowerShell** or **Command Prompt**, `cd` into the project folder (the one that contains `package.json`).
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the dev server:

   ```bash
   npm run dev
   ```

6. Open the site in your browser at **[http://127.0.0.1:43126](http://127.0.0.1:43126)** (same as `http://localhost:43123`). Leave the terminal window open while you edit; the page refreshes when you save files.

7. Production static build (optional):

   ```bash
   npm run build
   ```

   Output goes to `out/` — upload that folder to your host.

## Quick start (macOS / Linux)

```bash
npm install
npm run dev    # http://127.0.0.1:43126
npm run build  # static export to out/
```

Serve the export locally:

```bash
npx serve out
```

## Images & credits

Photography lives in `public/images/` (WebP). Paths and alt text are in `lib/media.ts`. **AI-generated** hero/about shots vs **Unsplash/Pexels** stock are listed in **`CREDITS.md`**.

To re-download stock assets: `bash scripts/download-photos.sh` (then fix any 404s per CREDITS).

## Edit contact & business info

All launch-critical placeholders live in **`lib/site-config.ts`**:

- Phone, email, WhatsApp number, address
- Domain / canonical URL (`digitechsolutions.pk`)
- Form mode: `mailto` (default) or `formspree` + endpoint URL
- Google Maps embed URL

## Edit content

| Content | File(s) |
|--------|---------|
| Services (13 pages) | `lib/services.ts` |
| How we work (engagement models) | `lib/engagement-models.ts`, `/how-we-work` |
| Case studies | `lib/case-studies.ts` |
| Blog posts | `lib/blog-posts.ts` |
| Home FAQs | `lib/home-content.ts` |
| Testimonials | `lib/testimonials.ts` |
| Client logos (marquee) | `lib/clients.ts` |
| Homepage stats | `lib/home-stats.ts` |
| SEO defaults | `lib/site-config.ts` → `seo` |

Service and blog routes are generated from these files via `generateStaticParams`.

## Contact form

Default: **mailto** opens the visitor's email client with a pre-filled message.

To use **Formspree** (or similar):

1. Set `form.provider` to `"formspree"` in `lib/site-config.ts`
2. Set `form.formspreeEndpoint` to your form URL

## Deploy

Build creates an `out/` folder suitable for:

- Cloudflare Pages, Netlify, Vercel (static), GitHub Pages, any static host

Set your host to serve `index.html` for 404s using `404.html` from the export.

Set `NEXT_PUBLIC_SITE_URL` at build time (default `https://digitechsolutionspk.com`) so sitemap, canonical, and Open Graph URLs match the live domain. Change contact email once via `publicContactEmail` in `lib/site-config.ts`.

## Placeholders (before launch)

- Phone: `+92 324 4495957` (WhatsApp: `https://wa.me/923244495957`)
- WhatsApp number in `site-config.ts`
- **Engagement models** (no public prices) in `lib/engagement-models.ts`
- **Testimonials** in `lib/testimonials.ts` (TAAQ verified; others placeholder)
- **Case studies** in `lib/case-studies.ts` (TAAQ Solutions is a live client; the other two are written as generic project case studies)
- **Map embed** on Contact page
- Domain purchase / DNS for `digitechsolutions.pk`

## Page list

- `/` Home
- `/services` + `/services/[slug]` (13 services)
- `/portfolio` + `/portfolio/[slug]` (3 case studies)
- `/how-we-work` (legacy `/pricing` redirects)
- `/about`
- `/blog` + `/blog/[slug]` (2 posts)
- `/contact`
- 404 via `not-found.tsx`
- `/sitemap.xml`, `/robots.txt` (generated)