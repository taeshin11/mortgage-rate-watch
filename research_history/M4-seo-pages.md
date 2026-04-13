# M4 — Programmatic SEO Pages

**Date:** 2026-04-13
**Status:** COMPLETE

## Pages Built

### Lenders
- /[locale]/lenders — index with all 12 lenders, sorted by 30yr rate
- /[locale]/lenders/[slug] — detail with all rate types, vs national average, FAQ schema

### States
- /[locale]/states — grid of all 50 states with abbreviation badges
- /[locale]/states/[state] — national rate, available lenders, state FAQ

### Loan Types
- /[locale]/loan-types — overview cards with current rates
- /[locale]/loan-types/[type] — detail with pros/cons, quick facts, top lenders table

## SEO Implementation

- generateMetadata() on every page with title, description
- hreflang alternates pointing to all 8 locales
- Canonical URLs set to primary locale

## Schema.org JSON-LD

- Homepage: WebSite + FAQPage
- Lender pages: FinancialProduct + BreadcrumbList + FAQPage
- State pages: BreadcrumbList + FAQPage
- Loan type pages: FinancialProduct + BreadcrumbList
- Calculator: WebApplication + BreadcrumbList

## Sitemap

- app/sitemap.ts generates 8 × (1 home + 1 lenders + 12 lenders + 1 states + 50 states + 1 loan-types + 6 types + 1 calculator + 1 compare)
- Total: ~576+ URLs
- Daily/weekly/monthly change frequencies

## Robots

- Allow all crawlers
- Points to /sitemap.xml
