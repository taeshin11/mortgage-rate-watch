# M3 — Homepage & Core UI

**Date:** 2026-04-13
**Status:** COMPLETE

## Components Built

- Navbar — sticky, mobile-responsive, language switcher
- RateCard — gradient header, rate, APR, trend arrow, change in bps
- RateChart — Chart.js line chart with 3 series (30yr, 15yr, ARM)
- LenderTable — sortable by all rate columns, apply links
- VisitorCounter — client-side, localStorage + API
- Footer — links, disclaimer, copyright, visitor counter
- LanguageSwitcher — dropdown with all 8 locales
- Breadcrumb — accessible nav with links
- SchemaLD — JSON-LD injector
- AdsterraSocialBar, AdsterraNativeBanner, AdsterraDisplay — placeholder components

## i18n

- 8 locale files: en, ko, ja, zh, es, fr, de, pt
- Nested JSON format
- Keys: nav, hero, rates, chart, lenders, calculator, footer, states, meta

## Analytics

- lib/analytics.ts with trackEvent() — fires on page view, calc use, lender click
- Fails silently if NEXT_PUBLIC_GS_WEBHOOK_URL not set

## Layout Architecture

- [locale]/layout.tsx includes Navbar + Footer via NextIntlClientProvider
- Individual pages render content only (no duplicate nav/footer)

## Ad Placements

- Social Bar: in [locale]/layout.tsx head area
- Native Banner: below hero on homepage
- Display Banner: between chart and lender table
