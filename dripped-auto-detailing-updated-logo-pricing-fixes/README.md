# Dripped Auto Detailing Website

Production-ready Next.js 15 + TypeScript + Tailwind CSS + App Router website for **Dripped Auto Detailing** at `www.drippeddetailinglv.com`.

## Built into this codebase

- Luxury homepage hero with premium visual design and CTAs.
- Full service overview for Exterior Detail, Essential Detail, Premium Detail, Dripped Out Detail, Ceramic Coatings, Maintenance Plans, Boat Detailing, and Add-ons.
- Individual SEO pages for every service.
- Service-area SEO pages for Summerlin, Centennial Hills, North Las Vegas, Aliante, Henderson, and Las Vegas.
- Pricing table using the finalized package pricing.
- Quote calculator with vehicle type, package, add-ons, estimated total, and text-ready quote CTA.
- Real gallery photos optimized to WebP with lazy loading, categories, and lightbox.
- Google review screenshot page and homepage preview.
- Before/after section using real uploaded work photos.
- FAQ content and FAQ schema.
- Google Maps embed/search link without requiring an API key.
- LocalBusiness schema, Service schema, Breadcrumb schema, WebSite schema, metadata, canonical URLs, Open Graph, Twitter cards, robots, and sitemap.
- Contact page with text-ready booking request form.
- SEO blog starter articles for Las Vegas detailing topics.

## Commands

```bash
npm install
npm run dev
npm run type-check
npm run lint
npm run build
npm run start
```

## Deployment to GitHub + Vercel

1. Create or open your GitHub repository.
2. Upload the project files from this folder. Do **not** upload `node_modules` or `.next`.
3. Commit the files to the main branch.
4. In Vercel, click **Add New Project** and import the GitHub repo.
5. Keep the defaults:
   - Framework: Next.js
   - Build command: `npm run build`
   - Output directory: leave blank
6. Deploy.
7. In Vercel, add the domain `www.drippeddetailinglv.com`.
8. In Namecheap DNS, use the DNS records Vercel gives you.
9. After DNS verifies, redeploy once and test:
   - `/`
   - `/quote`
   - `/gallery`
   - `/reviews`
   - `/services/dripped-out-detail`
   - `/service-areas/las-vegas`
   - `/sitemap.xml`

## Final notes before going live

The site currently uses a Google search/maps URL for the Google Business Profile because no exact share URL was provided in the upload. Once you copy the exact Google Business Profile review/share link, update it in `lib/site.ts`:

```ts
googleBusinessUrl: "YOUR_EXACT_GOOGLE_BUSINESS_PROFILE_URL",
mapsUrl: "YOUR_EXACT_GOOGLE_MAPS_URL",
mapEmbedUrl: "YOUR_EXACT_GOOGLE_MAPS_EMBED_URL",
```

If you create a business email later, add it in `lib/site.ts` under `email` and it will appear automatically where supported.

## Vercel npm install hotfix

This project includes a cleaned public npm registry lockfile and `.npmrc`. If Vercel previously failed during `npm install` with `npm error Exit handler never called!`, redeploy with **Clear Build Cache** enabled so Vercel does not reuse the bad cached install.
