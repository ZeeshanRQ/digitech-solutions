# SEO launch checklist — Digitech Solutions

Use this after the live domain (`https://digitechsolutionspk.com`) and DNS point to hosting. The site build reads **`NEXT_PUBLIC_SITE_URL`** for canonical URLs, sitemap, and Open Graph (default: `https://digitechsolutionspk.com`). Contact email is set once in **`lib/site-config.ts`** as `publicContactEmail`.

---

## 1. Pre-launch technical (on-site — done in repo)

- [ ] Set `NEXT_PUBLIC_SITE_URL=https://digitechsolutionspk.com` in production build environment.
- [ ] Confirm `out/sitemap.xml` and `out/robots.txt` deploy with the static export.
- [ ] Confirm default OG image: `/images/og/default-og.webp` (1200×630).
- [ ] Confirm the Digitech favicon is deployed at `/favicon.ico` and `/icon-512.png`; Google may take time to recrawl and update its search result icon.
- [ ] Run `npm run build` (includes internal link + meta length checks).
- [ ] Legacy service URLs: `/services/custom-web-apps-saas/` and `/services/api-backend-development/` redirect to full-stack (static client redirect + `next.config` for Node hosts).
- [ ] **Industry news** (`/news/`): separate from the blog; headlines come from `data/news.json` (RSS at build via `scripts/fetch-industry-news.mjs`). After launch, run a **daily rebuild** so stories stay fresh (static export does not update at runtime).

### Daily rebuild for industry news (post-launch)

The news feed refreshes only when `npm run build` runs (prebuild fetches RSS, falls back to the previous `data/news.json` if offline).

1. **GitHub Actions** — enable `.github/workflows/refresh-industry-news.yml` (scheduled 06:00 UTC). Add a deploy step: Cloudflare Pages **Deploy hook** URL as a secret and `curl -X POST` it after build, or use your host’s CLI (`vercel deploy`, `netlify deploy`, etc.).
2. **Cloudflare Pages** — Project → Settings → Builds → **Deploy hooks** → create hook; call it from CI after each successful build.
3. **Vercel** — Cron + deploy hook or Vercel CLI in CI with `VERCEL_TOKEN`.
4. Confirm `/news/` is in `sitemap.xml` and linked from the footer (“Industry news”), not the main header.

---

## 2. Google Search Console

1. Sign in: https://search.google.com/search-console  
2. **Add property** → URL prefix: `https://digitechsolutionspk.com`  
3. **Verify ownership** (pick one):
   - DNS TXT record at your registrar (recommended), or  
   - HTML file upload to site root, or  
   - Google Analytics / Tag Manager if already installed.  
4. **Sitemaps** → Submit: `https://digitechsolutionspk.com/sitemap.xml`  
5. **URL inspection** → Request indexing for:
   - Homepage  
   - `/services/`  
   - Top service pages (SEO, full-stack, digital marketing, WhatsApp automation)  
6. Monitor **Pages** and **Core Web Vitals** after 1–2 weeks.

---

## 3. Bing Webmaster Tools

1. https://www.bing.com/webmasters  
2. Add site → verify (DNS or XML file).  
3. Submit sitemap: `https://digitechsolutionspk.com/sitemap.xml`  
4. Optional: import settings from Google Search Console.

---

## 4. Google Business Profile (GBP)

**Business name:** Digitech Solutions  
**Primary category:** Marketing agency (or *Website designer* if you want leads weighted to web)  
**Secondary:** Software company, Internet marketing service, Consultant  

**Address:** Service-area business — **Lahore, Punjab, Pakistan** (hide street address if home-based; set service area radius).  
**Phone:** +92 324 4495957  
**Website:** `https://digitechsolutionspk.com`  
**Hours:** Match how you actually answer WhatsApp (e.g. Mon–Sat, or “Open 24 hours” only if true).

### GBP description draft (copy/paste, edit as needed)

```
Digitech Solutions is a Lahore-based digital marketing and software team. We help businesses in Pakistan and abroad with SEO, paid ads, fast websites, custom web apps, and WhatsApp automation — built by engineers so sites and integrations work reliably.

Services include local SEO for Lahore, Meta and Google ads, website and e-commerce design, branding, content, full-stack development, AI chatbots, GoHighLevel CRM setup, and n8n workflow automation. We quote custom scope after a short discovery call (no public price list).

Contact us on WhatsApp at +92 324 4495957 or digitechsolspk@gmail.com for a free quote.
```

### GBP services list (match site slugs)

- Digital marketing & paid ads  
- SEO & local SEO  
- Website & e-commerce design  
- Social media management  
- Branding & business naming  
- Graphic design & 3D modelling  
- Content writing  
- Website / app development (full-stack)  
- QA & test automation  
- AI chatbots & WhatsApp automation  
- AI development & integration  
- GoHighLevel CRM & funnels  
- n8n & workflow automation  

### Photos

- Logo (square), cover (team/workspace), 3–5 real project or office shots (no stock sunsets).  
- Refresh quarterly; avoid duplicate images across GBP and website hero.

---

## 5. NAP consistency (Name, Address, Phone)

Keep identical everywhere:

| Field | Value |
|-------|--------|
| Name | Digitech Solutions |
| City | Lahore, Punjab, Pakistan |
| Phone | +92 324 4495957 |
| Email | digitechsolspk@gmail.com |
| URL | https://digitechsolutionspk.com |

Update **Facebook, LinkedIn, Instagram** with real profile URLs, then add them to `lib/site-config.ts` → `social` so JSON-LD `sameAs` populates.

---

## 6. Free directories & citations (~15)

Submit the same NAP + short description. Prefer **free** listings; skip paid “SEO packages.”

**Pakistan / South Asia**

1. Pakwheels Business / local Lahore business listings (if category fits)  
2. Hamariweb business directory (Pakistan)  
3. Connect Pakistan SME directories (government or chamber — check eligibility)  
4. Lahore Chamber of Commerce member directory (if member)  
5. Pakistan Yellow Pages / PakYellow (free basic)  
6. Tech About Pakistan / local startup lists (when they accept submissions)  
7. Findpk.com / similar free Pakistan business indexes  

**Global (free tiers)**

8. Google Business Profile (above)  
9. Bing Places  
10. Apple Business Connect (if applicable)  
11. Crunchbase (basic org profile — factual only)  
12. Clutch.co — **create company profile** (see backlinks below)  
13. GoodFirms — company listing  
14. DesignRush — agency directory (free application)  
15. Brownbook.net / Cylex — free basic citations  

Always use the **same URL and phone**. Decline duplicate auto-generated listings; claim and merge instead.

---

## 7. Backlink ideas (earned, not bought)

- **Clutch** — Complete profile, invite 2–3 clients when they agree (no fake reviews).  
- **DesignRush** — Agency profile + optional expert articles if accepted.  
- **GoodFirms** — Profile + project descriptions (no invented metrics).  
- **GitHub** — Open-source snippets or small tools with site link in org README.  
- **Guest posts** — Punjab/Lahore tech or marketing blogs; pitch practical articles (WhatsApp automation, local SEO), not advertorials.  
- **Partner links** — Clients you built sites for (e.g. TAAQ Solutions) with mutual “built by” footer if they agree.  
- **University / event talks** — Enablers, LCCI, or meetup slides linking to relevant service pages.  
- **HARO / journalist queries** — Short expert quotes on SaaS, ads, or Pakistan market (only when factual).  

---

## 8. Post-launch monitoring (first 90 days)

- Weekly: GSC impressions/clicks for “digital marketing lahore”, “website development lahore”, “seo services lahore”.  
- Monthly: GBP insights (calls, direction requests, website clicks).  
- Fix crawl errors in GSC within 48 hours.  
- Add new blog posts to sitemap automatically via rebuild + deploy.  
- Re-run `npm run build` before each release (image uniqueness + link + meta checks).

---

## 9. Environment variable reference

```bash
# Production build (Vercel, Netlify, CI, etc.)
NEXT_PUBLIC_SITE_URL=https://digitechsolutionspk.com
```

Local dev can omit this; the default `.com` URL is used for JSON-LD and previews.