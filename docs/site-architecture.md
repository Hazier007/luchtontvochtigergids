# Site architecture

## Routegroepen

- `/` home
- `/categorie` index + 5 detailpagina's
- `/koopgids` index + 9 detailpagina's
- `/reviews` index + 6 detailpagina's
- `/vergelijk` index + 4 detailpagina's
- `/capaciteit-calculator` tool landing page
- `/privacy`, `/cookies`, `/disclaimer`, `/contact`, `/over-ons`

## Paginatotaal

- Home: 1
- Categorie: 6
- Koopgids: 10
- Reviews: 7
- Vergelijk: 5
- Tool: 1
- Legal/contact: 5

**Totaal:** 35 indexeerbare pagina's

## Technische bouwblokken

- Contentmodel in `src/lib/content.ts`
- Affiliate URL-opbouw in `src/lib/affiliate.ts`
- SEO metadata per route via App Router metadata API
- Sitemap + robots als metadata-routes
