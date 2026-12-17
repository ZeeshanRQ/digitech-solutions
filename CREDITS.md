# Image credits

All imagery is stored under `public/images/` as WebP. Replace or regenerate assets when you have official team photography.

## Home why choose section

| File | Used on | Notes |
|------|---------|-------|
| `public/images/sections/why-us-team.webp` | Home why choose (split photo) | See Unsplash table (`section-why-us`) |

## Home intro band

| File | Used on | Notes |
|------|---------|-------|
| `public/images/home/intro-brand-poster.svg` | Home about intro (right stack) | In-house Digitech poster graphic |
| `public/images/about/workspace.webp` | Home about intro | See AI-generated table below (`about-workspace`) |
| `public/images/sections/why-us-team.webp` | Home about intro | See Unsplash table (`section-why-us`) |

## Testimonial founder headshots

Displayed avatars are 256×256 WebP (face-centred, Lanczos upscale + light sharpen). UI renders at 48×48.

| File | Person | Source URL | Source resolution | Face match | Notes |
|------|--------|------------|-------------------|------------|-------|
| `public/images/testimonials/ahmed-raza.webp` | Ahmed Raza, TAAQ Solutions | Owner Facebook profile (Marketing Director at Taaq Solutions); searched Facebook page [taaq.solutions](https://www.facebook.com/taaq.solutions), Instagram @taaq.sols, [taaqsols.com](https://www.taaqsols.com), image search — no higher-res public headshot verified | 62×62 | Yes (owner crop) | No upgrade; primary = upscale of owner crop |
| `public/images/testimonials/imran-adnan.webp` | Imran, Mint Solutions | [unavatar.io/linkedin/imranadnan](https://unavatar.io/linkedin/imranadnan) → LinkedIn [in/imranadnan](https://www.linkedin.com/in/imranadnan) | 200×200 | Yes (grey moustache, suit, striped tie) | Replaced 145×146 owner crop; mintsols.com team JPG was not this portrait |
| `public/images/testimonials/imran-adnan-fallback.webp` | *(same)* | Owner-confirmed low-res crop | 145×146 → 256 | Yes | Fallback if LinkedIn/unavatar unavailable |
| `public/images/testimonials/rehan-adnan.webp` | Rehan Adnan Qureshi, Enabling Solutions | [unavatar.io/linkedin/rehan-adnan-qureshi-25062416](https://unavatar.io/linkedin/rehan-adnan-qureshi-25062416) → [in/rehan-adnan-qureshi-25062416](https://www.linkedin.com/in/rehan-adnan-qureshi-25062416) | 200×200 | Yes (navy suit, arms crossed, beard) | Replaced owner crop; mintsols.com `rehan-adnan.jpg` (300×300) was a different person |
| `public/images/testimonials/rehan-adnan-fallback.webp` | *(same)* | Owner-confirmed low-res crop | 166×146 → 256 | Yes | Fallback |

Additional owner-review candidates: `/opt/cursor/artifacts/candidate-<slug>-*.jpg|png`.

## Testimonial card company logos

| File | Company | Source |
|------|---------|--------|
| `public/images/clients/taaq-solutions.webp` | TAAQ Solutions | Existing client asset (TAAQ network) |
| `public/images/testimonials/logos/arghavan.webp` | Arghavan | Header logo from [arghavan.com.pk](https://arghavan.com.pk/wp-content/uploads/2025/07/arghavan-logo.svg) |
| `public/images/testimonials/logos/mint-solutions.webp` | Mint Solutions | WordPress site icon from [mintsols.com](https://mintsols.com/wp-content/uploads/2024/10/site-icon.png) — full `mintsols-logo-retina.svg` returns 406 to hotlinking bots |
| `public/images/clients/enabling-solutions.webp` | Enabling Solutions | Existing client asset |

## Client logos (TAAQ Solutions network)

Raster logos are WebP conversions of assets listed on [taaqsols.com](https://www.taaqsols.com) (partners / brands section). SVG marks are copied unchanged. Full list and source URLs: `lib/clients.ts`. Used on the Digitech homepage logo marquee with owner permission via the TAAQ Solutions relationship.

## AI-generated (Cursor image generation)

Created November 2025 for Digitech Solutions. **Not photographs of real people or locations** — synthetic editorial-style images tuned for natural lighting and South Asian / Lahore office aesthetics. Review before public launch.

| File | Used on | creditId |
|------|---------|----------|
| `public/images/hero/collage/designer.webp` | Home hero v5 collage | `collage-designer-ai` |
| `public/images/hero/collage/handshake.webp` | Home hero v5 collage | `collage-handshake-ai` |
| `public/images/hero/agency-showcase.webp` | *(v4 legacy)* copied to `collage/boardroom.webp` | `hero-agency-showcase-v4` |
| `public/images/hero/collaboration-primary.webp` | *(unused v4)* — retained in repo only | `hero-collaboration-primary` |
| `public/images/hero/collaboration-secondary.webp` | *(unused v4)* — retained in repo only | `hero-collaboration-secondary` |
| `public/images/about/team-meeting.webp` | About hero | `about-team-meeting` |
| `public/images/about/workspace.webp` | About — workspace section | `about-workspace` |
| `public/images/partnerships/hero.webp` | Partnerships page hero | `partnerships-hero-ai` |
| `public/images/partnerships/models.webp` | Partnerships — models band | `partnerships-models-ai` |
| `public/images/partnerships/trust.webp` | Partnerships — how we work band | `partnerships-trust-ai` |

## Unsplash License

[Unsplash License](https://unsplash.com/license) — free use with optional attribution appreciated.

| File | creditId | Photographer | Source page |
|------|----------|--------------|-------------|
| `public/images/hero/collage/boardroom.webp` | `collage-boardroom` | *(AI — see above)* | — |
| `public/images/hero/collage/developer.webp` | `collage-developer` | Danial Iglesias | https://unsplash.com/photos/silver-macbook-pro-on-white-table-b2H7sdDa2Bc |
| `public/images/hero/collage/devices.webp` | `collage-devices` | Olia Gozha | https://unsplash.com/photos/person-using-macintosh-desk-Ihs1tj9-rGU |
| `public/images/hero/collage/whiteboard.webp` | `collage-whiteboard` | Alexis Brown | https://unsplash.com/photos/people-sitting-down-near-table-with-assorted-laptop-computers-WEWTGkPUYZo |
| `public/images/sections/why-us-team.webp` | `section-why-us` | Alexis Brown | https://unsplash.com/photos/people-sitting-down-near-table-with-assorted-laptop-computers-WEWTGkPUYZo |
| `public/images/sections/process-workspace.webp` | `section-process` | krakenimages | https://unsplash.com/photos/person-in-black-long-sleeve-shirt-sitting-beside-woman-in-gray-long-sleeve-shirt-376KNIQpy0U |
| `public/images/services/digital-marketing.webp` | `service-digital-marketing` | Carlos Muza | https://unsplash.com/photos/turned-on-gray-laptop-computer-QkFwdM4OLeE |
| `public/images/services/website-design.webp` | `service-website-design` | Olia Gozha | https://unsplash.com/photos/person-using-macintosh-desk-Ihs1tj9-rGU |
| `public/images/services/branding.webp` | `service-branding` | Andrew Neel | https://unsplash.com/photos/person-holding-iphone-6-in-focus-photography-TLRzJ0RHmvo |
| `public/images/services/custom-apps.webp` | `service-custom-apps` | Danial Iglesias | https://unsplash.com/photos/silver-macbook-pro-on-white-table-b2H7sdDa2Bc |
| `public/images/services/qa-automation.webp` | `service-qa-automation` | Markus Winkler | https://unsplash.com/photos/woman-in-black-jacket-sitting-on-chair-in-front-of-computer-IS5RAfg6itc |
| `public/images/services/ai-chatbots.webp` | `service-ai-chatbots` | Levart_Photographer | https://unsplash.com/photos/an-image-of-a-brain-with-a-bunch-of-different-things-on-it-91GH0URXy7c |
| `public/images/services/api-backend.webp` | `service-api-backend` | Markus Winkler | https://unsplash.com/photos/black-computer-keyboard-on-white-table-nSqDg_5Un2o |
| `public/images/blog/local-seo-cover.webp` | `blog-local-seo` | Benjamin Child | https://unsplash.com/photos/low-angle-photo-of-city-expressway-at-night--feRVLux-Ew |

## Pexels License

[Pexels License](https://www.pexels.com/license/) — free use, no attribution required.

| File | creditId | Photographer | Source page |
|------|----------|--------------|-------------|
| `public/images/services/social-media.webp` | `service-social-media` | Kaboompics.com | https://www.pexels.com/photo/social-media-icons-267350/ |
| `public/images/services/seo.webp` | `service-seo` | Kaboompics.com | https://www.pexels.com/photo/person-using-macbook-pro-on-white-table-265087/ |
| `public/images/services/graphic-design.webp` | `service-graphic-design` | Alejandro Escamilla | https://www.pexels.com/photo/turned-off-macbook-196644/ |
| `public/images/services/content-writing.webp` | `service-content-writing` | picjumbo.com | https://www.pexels.com/photo/person-writing-on-notebook-261763/ |
| `public/images/services/full-stack-web-development.webp` | `service-full-stack-web-v36` | Markus Winkler | https://unsplash.com/photos/photo-1555066931-4365d14bab8c |
| `public/images/services/hub/full-stack-web-development.webp` | `service-full-stack-web-v35-hub-v22` | ThisIsEngineering | https://www.pexels.com/photo/4974915/ |
| `public/images/services/ai-development-integration.webp` | `service-ai-development-integration-v36` | Google DeepMind | https://unsplash.com/photos/photo-1677442136019-21780ecad995 |
| `public/images/services/hub/ai-development-integration.webp` | `service-ai-development-integration-v36-hub-v22` | Marvin Meyer | https://unsplash.com/photos/photo-1498050108023-c5249f4df085 |
| `public/images/services/branding.webp` | `service-branding-v36` | Austin Distel | https://unsplash.com/photos/photo-1556761175-5973dc0f32e7 |
| `public/images/services/website-design.webp` | `service-website-design-v36` | NordWood Themes | https://unsplash.com/photos/photo-1551650975-87deedd944c3 |
| `public/images/blog/website-essentials-cover.webp` | `blog-website-essentials` | Christina Morillo | https://www.pexels.com/photo/photo-of-people-using-laptop-and-macbook-pro-1181677/ |
| `public/images/blog/website-cost-pakistan-cover.webp` | `service-website-design` (re-export) | Olia Gozha | https://unsplash.com/photos/person-using-macintosh-desk-Ihs1tj9-rGU |
| `public/images/blog/whatsapp-automation-cover.webp` | `service-social-media` (re-export) | Kaboompics.com | https://www.pexels.com/photo/social-media-icons-267350/ |
| `public/images/cases/taaq-exhibition.webp` | `case-taaq-exhibition` | Hrvoje Romac | https://www.pexels.com/photo/people-in-exhibition-176851/ |


## Case study images (AI-generated, v70)

Original AI-generated artwork created for Digitech Solutions — no third-party stock. Files: `public/images/portfolio/retail-brand-paid-social-launch/{cover,creative,tracking}.webp` and `public/images/portfolio/b2b-saas-platform-build/{cover,planning,pipeline}.webp` (see `public/images/portfolio/sources.json`).

## Portfolio preview covers (photo composites v56)

Regenerate: `node scripts/render-portfolio-photo-mockups.mjs` (UI from `scripts/portfolio-preview-covers/`, stock from `scripts/portfolio-photo-mockups.json`). Perspective composite via `scripts/composite-portfolio-mockup.py` (OpenCV). Full manifest: `public/images/portfolio/sources.json`.

| Cover | Stock source | License |
|------|----------------|--------|
| `portfolio/ask-my-documents/cover.webp` | [Unsplash photo-1496181133206](https://unsplash.com/photos/photo-1496181133206-80ce9b88a853) | Unsplash |
| `portfolio/eyecarex-test-automation/cover.webp` | [Unsplash photo-1496181133206](https://unsplash.com/photos/photo-1496181133206-80ce9b88a853) | Unsplash |
| `portfolio/eyecare-x-mobile/cover.webp` | [Pexels 699122](https://www.pexels.com/photo/iphone-on-brown-wooden-table-699122/) | Pexels |

## Service heroes & inline (v57 relevance audit)

Regenerate heroes: `node scripts/v57-service-relevant-images.mjs`  
Regenerate inlines: `node scripts/seed-service-inline-images.mjs`  
Contact sheets: `node scripts/service-heroes-contact-sheet.mjs`, `node scripts/service-inline-contact-sheet.mjs`

| Asset | Source (approx.) |
|--------|------------------|
| `services/hub/qa-test-automation.webp` | Unsplash `photo-1551288049` (analytics dashboard) |
| `services/qa-automation.webp` | Unsplash `photo-1555949963` (desk + devices) |
| `services/hub/social-media-management.webp` | Pexels 7567537 |
| `services/hub/content-writing.webp` | Pexels 3197649 |
| `services/content-writing.webp` | Pexels 7688336 |
| `services/hub/ai-chatbots-whatsapp-automation.webp` | Pexels 6458062 |
| `services/ai-development-integration.webp` | Pexels 30530419 |
| `services/graphic-design.webp` | Pexels 1703329 |

Inline swaps are recorded in `public/images/services/inline-sources.json`.

## Refreshing assets

- AI hero/about: regenerate and replace WebP, update this file.
- Stock: run `scripts/download-photos.sh` (Unsplash) and/or use `scripts/download-photos.sh` + Pexels URLs documented above.
- Map paths and alt text in `lib/media.ts`.

## Next.js development & hire developers (v63)

Card, page-hero and in-content photos added for `/services/nextjs-development/` and `/services/hire-developers/`. Each file is a different source photo — not a crop of another site image.

| File | creditId | Photographer | Source |
| --- | --- | --- | --- |
| `public/images/services/nextjs-development.webp` | `service-nextjs-development` | Ben Kolde | [Unsplash](https://unsplash.com/photos/photo-1507238691740-187a5b1d37b8) |
| `public/images/services/hub/nextjs-development.webp` | `service-nextjs-development-hub` | Unsplash photographer | [Unsplash](https://unsplash.com/photos/photo-1587614382346-4ec70e388b28) |
| `public/images/services/nextjs-development/inline-1.webp` | `service-nextjs-development-inline-1` | Unsplash photographer | [Unsplash](https://unsplash.com/photos/photo-1522542550221-31fd19575a2d) |
| `public/images/services/nextjs-development/inline-2.webp` | `service-nextjs-development-inline-2` | Mike Ngo | [Pexels](https://www.pexels.com/photo/1181271/) |
| `public/images/services/nextjs-development/inline-3.webp` | `service-nextjs-development-inline-3` | Mike Ngo | [Pexels](https://www.pexels.com/photo/1181243/) |
| `public/images/services/hire-developers.webp` | `service-hire-developers` | Canva Studio | [Pexels](https://www.pexels.com/photo/3194518/) |
| `public/images/services/hub/hire-developers.webp` | `service-hire-developers-hub` | Unsplash photographer | [Unsplash](https://unsplash.com/photos/photo-1551434678-e076c223a692) |
| `public/images/services/hire-developers/inline-1.webp` | `service-hire-developers-inline-1` | Harry Parvin | [Pexels](https://www.pexels.com/photo/3861958/) |
| `public/images/services/hire-developers/inline-2.webp` | `service-hire-developers-inline-2` | Unsplash photographer | [Unsplash](https://unsplash.com/photos/photo-1521737604893-d14cc237f11d) |
| `public/images/services/hire-developers/inline-3.webp` | `service-hire-developers-inline-3` | Vlada Karpovich | [Pexels](https://www.pexels.com/photo/woman-working-at-home-using-her-laptop-4050290/) |

Licences: [Unsplash License](https://unsplash.com/license) and [Pexels License](https://www.pexels.com/license/).
