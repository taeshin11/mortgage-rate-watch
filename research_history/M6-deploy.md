# M6 — Deploy & QA

**Date:** 2026-04-13
**Status:** COMPLETE

## Deployment

**Vercel URL:** https://mortgage-rate-watch.vercel.app
**GitHub Repo:** https://github.com/taeshin11/mortgage-rate-watch

## Build Results

- Next.js 16.2.3 (Turbopack)
- 0 TypeScript errors
- 600 static pages generated
- Build time: ~25 seconds on Vercel

## QA Verification

| Route | Status |
|---|---|
| /en (homepage) | ✅ 200 |
| /sitemap.xml | ✅ 200 |
| /robots.txt | ✅ 200 |
| /en/lenders | ✅ 200 |
| /ko/states/california | ✅ 200 |
| /en/calculator | ✅ 200 |
| /ja/loan-types/fha | ✅ 200 |
| /zh/lenders/rocket-mortgage | ✅ 200 |
| /es/states/texas | ✅ 200 |
| /de/compare | ✅ 200 |
| /api/visitor (POST) | ✅ 200 + {"total":1001} |

## Schema Markup

- ✅ application/ld+json present on homepage (3 schemas: WebSite + FAQPage)
- ✅ BreadcrumbList on lender/state/loan-type pages
- ✅ FinancialProduct on lender and loan type pages
- ✅ FAQPage schema with real FAQ data

## Sitemap

- ✅ /sitemap.xml accessible
- Covers all 8 locales × (1 home + 1 lenders + 12 lenders + 1 states + 50 states + 1 loan-types + 6 types + 1 calculator + 1 compare)
- 576+ URL entries

## i18n

- 8 locales rendering without errors
- hreflang alternates on all pages via generateMetadata()

## Adsterra Placeholders

- Social Bar: placeholder component in layout (ready for script)
- Native Banner: below hero on homepage
- Display Banner: between chart and lender table

## Visitor Counter

- API working: POST /api/visitor returns total count
- Client-side localStorage tracks "today" count
- Footer displays both today and total

## Notes

- Routes are server-rendered (dynamic) due to FRED API fetch on each request
- FRED API has fallback data generation if unavailable
- next-intl middleware handles locale routing
- middleware.ts has deprecation warning (Next.js 16.2 prefers "proxy") — functional but noted
