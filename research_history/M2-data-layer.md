# M2 — Data Layer

**Date:** 2026-04-13
**Status:** COMPLETE

## FRED API Integration

- URL: `https://api.stlouisfed.org/fred/series/observations`
- Series: MORTGAGE30US, MORTGAGE15US, MORTGAGE5US
- No API key needed for public series
- Fallback data generated if API fails
- ISR revalidation: 86400 seconds (24 hours)

## Lenders Data

- 12 lenders in data/lenders-fallback.json
- Wells Fargo, Chase, Bank of America, Rocket Mortgage, United Wholesale Mortgage,
  loanDepot, Fairway Independent, Guild Mortgage, Caliber Home Loans, Freedom Mortgage,
  PennyMac, NewRez + extras (Citizens Bank, Navy Federal, Better Mortgage)
- Fields: slug, name, rate30yr, rate15yr, rateArm, rateFha, rateVa, applyUrl, states, logo

## States Data

- All 50 US states in data/states.json
- Fields: name, slug, abbr

## Loan Types

- 6 types in data/loan-types.json
- 30-year-fixed, 15-year-fixed, arm, fha, va, usda

## API Routes

- GET /api/rates — serves latest FRED rates (ISR cached)
- GET/POST /api/visitor — in-memory visitor counter

## Visitor Counter

- In-memory module-level counter (starts at 1000 baseline)
- Client tracks "today" via localStorage date key
- Falls back gracefully if API fails
