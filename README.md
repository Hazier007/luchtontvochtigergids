# Luchtontvochtiger Gids België

Niche affiliate site (Next.js App Router) voor de Belgische markt rond
luchtontvochtigers.

## Scope

- 20+ SEO-landingspagina's via content clusters:
  - `categorie/*`
  - `koopgids/*`
  - `reviews/*`
  - `vergelijk/*`
- Gratis toolpagina: `capaciteit-calculator`
- Affiliate links met merchant-specifieke tracking hooks
- AdSense readiness: script + account meta + `public/ads.txt`
- Indexatie readiness: `src/app/robots.ts` + `src/app/sitemap.ts`

## Lokale setup

```bash
npm install
npm run dev
```

Buildcontrole:

```bash
npm run build
```

## Affiliate env vars

Optioneel voor partner tags per merchant:

- `BOL_AFFILIATE_ID`
- `COOLBLUE_AFFILIATE_ID`
- `MEDIAMARKT_AFFILIATE_ID`

Wanneer deze niet gezet zijn, blijven links werken zonder merchant-specifieke
affiliate-id.

## Documentatie

- `docs/niche-research.md`
- `docs/keyword-research.md`
- `docs/site-architecture.md`
- `docs/tool-launch-plan.md`
- `docs/gsc-submission-checklist.md`
