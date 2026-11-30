# Digitech Solutions — Marketing Website

Production-oriented static marketing site for **Digitech Solutions**, a Lahore-based digital marketing and software agency.

**Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4, `output: "export"` for static hosting.

## Quick start

```bash
npm install
npm run dev    # http://127.0.0.1:43123
npm run build  # static export to out/
```

Serve the export locally:

```bash
npx serve out
```

## Edit contact & business info

All launch-critical placeholders live in **`lib/site-config.ts`**:

- Phone, email, WhatsApp number, address
- Domain / canonical URL (`digitechsolutions.pk`)
- Form mode: `mailto` (default) or `formspree` + endpoint URL
- Google Maps embed URL

## Edit content

| Content | File(s) |
|--------|---------|
| Services (11 pages) | `lib/services.ts` |
| Pricing (PKR placeholders) | `lib/pricing.ts` |
| Case studies | `lib/case-studies.ts` |
| Blog posts | `lib/blog-posts.ts` |
| Home FAQs & testimonials | `lib/home-content.ts` |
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

Update `siteConfig.url` when the domain is live so sitemap, canonical, and Open Graph URLs are correct.

## Placeholders (before launch)

- Phone: `+92 3XX XXXXXXX`
- WhatsApp number in `site-config.ts`
- All **pricing** amounts in `lib/pricing.ts` (marked PLACEHOLDER)
- **Testimonials** in `lib/home-content.ts`
- **Two case studies** in `lib/case-studies.ts` (TAAQ Solutions is real)
- **Map embed** on Contact page
- Domain purchase / DNS for `digitechsolutions.pk`

## Page list

- `/` Home
- `/services` + `/services/[slug]` (11 services)
- `/portfolio` + `/portfolio/[slug]` (3 case studies)
- `/pricing`
- `/about`
- `/blog` + `/blog/[slug]` (2 posts)
- `/contact`
- 404 via `not-found.tsx`
- `/sitemap.xml`, `/robots.txt` (generated)