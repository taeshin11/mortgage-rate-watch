# MortgageRateWatch — PRD
# Today's Mortgage Rates by Lender

---

## Overview

**Service Name:** MortgageRateWatch  
**Tagline:** Compare Today's Mortgage Rates by Lender — 30yr, 15yr, ARM, FHA  
**Domain suggestion:** mortgageratewatch.com (or Vercel subdomain for dev)  
**Folder:** `C:\MakingApps\260413\mortgage-rate-watch\`  
**GitHub Repo:** `taeshin11/mortgage-rate-watch` (create via `gh repo create`)  
**Deploy:** Vercel (`npx vercel --prod`)  
**Backend (if needed):** Railway free tier  

MortgageRateWatch is a programmatic SEO dashboard that shows daily mortgage rates broken down by loan type (30-year fixed, 15-year fixed, 5/1 ARM, FHA) and by lender. It targets users searching for current mortgage rates before applying, and aggregates publicly available rate data to give them a consolidated view. The site generates hundreds of SEO-optimized pages (per state, per lender, per loan type) and is entirely free to build and operate.

---

## Target Users & Pain Points

| User Segment | Pain Point |
|---|---|
| First-time homebuyers | Don't know where to find real-time rates; overwhelmed by lender marketing |
| Refinancers | Need quick side-by-side comparison without calling each lender |
| Real estate investors | Want historical context and trend lines on rate movement |
| Financial advisors | Need a clean dashboard to share with clients |

**Core user intent:** "What is today's 30-year mortgage rate?" / "Which lender has the lowest rate right now?"

---

## Core Features

| ID | Feature | Priority | Status |
|---|---|---|---|
| F01 | Rate dashboard homepage with today's rates for all loan types | P0 | TODO |
| F02 | Lender detail pages `/lenders/[slug]` — rate history + product breakdown | P0 | TODO |
| F03 | State SEO pages `/states/[state]` — rates and lender coverage in state | P0 | TODO |
| F04 | Loan type pages `/loan-types/[type]` — 30yr, 15yr, ARM, FHA, VA, USDA | P0 | TODO |
| F05 | Mortgage calculator `/calculator` — payment, affordability, amortization | P0 | TODO |
| F06 | Rate trend chart (7-day, 30-day, 90-day) via Chart.js using FRED data | P1 | TODO |
| F07 | Rate alert email subscription (via free EmailJS or Formspree) | P2 | TODO |
| F08 | Compare tool — pick 2 lenders side by side | P1 | TODO |
| F09 | Visitor counter (today + total) in footer | P0 | TODO |
| F10 | i18n (8 languages) via next-i18next | P0 | TODO |
| F11 | Google Sheets webhook on every user interaction | P0 | TODO |
| F12 | Adsterra ad placements (Social Bar, Native Banner, Display) | P0 | TODO |
| F13 | Schema.org JSON-LD (FinancialProduct, BreadcrumbList, FAQPage) | P0 | TODO |
| F14 | Sitemap.xml + robots.txt auto-generated | P0 | TODO |
| F15 | hreflang tags for all 8 language variants | P0 | TODO |
| F16 | FRED API rate chart data ingestion (30yr fixed: series MORTGAGE30US) | P0 | TODO |
| F17 | Google Sheets as CMS for lender data (public sheet, fetched at build) | P1 | TODO |
| F18 | research_history/ folder with milestone logs | P0 | TODO |

---

## Tech Stack

```
Framework:        Next.js 14 (App Router, SSG + ISR)
Styling:          Tailwind CSS v3
Charts:           Chart.js + react-chartjs-2
i18n:             next-i18next (or next-intl)
Data - Rates:     FRED API (free, no key needed for public series)
Data - Lenders:   Google Sheets (public CSV export URL)
Data - CFPB:      CFPB Consumer Complaint / HMDA public data API
Icons:            Lucide React
Deployment:       Vercel (npx vercel --prod)
Repo:             GitHub (gh CLI: gh repo create taeshin11/mortgage-rate-watch --public)
Analytics:        Vercel Analytics (free tier)
Forms:            Formspree free tier (rate alerts)
Visitor Counter:  localStorage + Vercel KV (free tier) or simple JSON API on Railway
```

### Environment Variables (`.env.local`)
```
FRED_API_KEY=                        # Free at fred.stlouisfed.org (optional, public series work without key)
NEXT_PUBLIC_GOOGLE_SHEET_CSV=        # Public Google Sheet CSV export URL for lender data
NEXT_PUBLIC_GS_WEBHOOK_URL=          # Google Apps Script webhook URL
NEXT_PUBLIC_ADSTERRA_SOCIAL_BAR=     # TODO: add after key received
NEXT_PUBLIC_ADSTERRA_NATIVE=         # TODO: add after key received
NEXT_PUBLIC_ADSTERRA_DISPLAY=        # TODO: add after key received
```

---

## Data Sources (Free Only)

### 1. FRED API — Federal Reserve Economic Data
- **30-year fixed rate:** `MORTGAGE30US` (weekly)
- **15-year fixed rate:** `MORTGAGE15US` (weekly)
- **5/1 ARM:** `MORTGAGE5US` (weekly)
- **API base:** `https://api.stlouisfed.org/fred/series/observations`
- **Authentication:** Free registration at fred.stlouisfed.org
- **Fetch at:** Build time (ISR every 24h) or via cron on Railway

### 2. Google Sheets as Lender CMS
- Create a public Google Sheet with columns: `lender_slug, lender_name, rate_30yr, rate_15yr, rate_arm, rate_fha, rate_va, logo_url, apply_url, states_available, last_updated`
- Publish as CSV: File > Share > Publish to web > CSV
- Fetch CSV at build time using Papa Parse

### 3. CFPB HMDA Public Data
- **URL:** `https://ffiec.cfpb.gov/api/public/hmda/`
- Use for lender origination volume, market share context

### 4. Static fallback JSON
- `data/rates-fallback.json` — hardcoded rates from last known good fetch
- Updated manually if APIs fail

---

## Page Structure & SEO

### Routes

| Route | Purpose | SEO Target Keywords |
|---|---|---|
| `/` | Homepage dashboard — current rates all types | "today's mortgage rates", "current mortgage rates" |
| `/lenders` | All lenders index | "mortgage lenders comparison" |
| `/lenders/[slug]` | Per-lender detail + rate history | "[lender name] mortgage rates" |
| `/states` | All states index | "mortgage rates by state" |
| `/states/[state]` | Per-state rates + lender list | "[state] mortgage rates today" |
| `/loan-types` | Loan type overview | "mortgage loan types" |
| `/loan-types/30-year-fixed` | 30yr fixed deep dive | "30 year fixed mortgage rate today" |
| `/loan-types/15-year-fixed` | 15yr fixed deep dive | "15 year fixed mortgage rate" |
| `/loan-types/arm` | ARM rates deep dive | "adjustable rate mortgage rates" |
| `/loan-types/fha` | FHA rates | "FHA loan rates today" |
| `/loan-types/va` | VA rates | "VA mortgage rates" |
| `/calculator` | Mortgage payment calculator | "mortgage calculator", "mortgage payment calculator" |
| `/blog/[slug]` | Static MDX blog (optional) | long-tail keywords |
| `/sitemap.xml` | Auto-generated | — |
| `/robots.txt` | Allow all | — |

### SEO Implementation
```jsx
// In each page's generateMetadata():
export async function generateMetadata({ params }) {
  return {
    title: `${state} Mortgage Rates Today | MortgageRateWatch`,
    description: `Compare today's mortgage rates in ${state}. Current 30-year, 15-year, ARM, and FHA rates from top lenders.`,
    alternates: {
      canonical: `https://mortgageratewatch.com/states/${params.state}`,
      languages: {
        'en': `/en/states/${params.state}`,
        'ko': `/ko/states/${params.state}`,
        'ja': `/ja/states/${params.state}`,
        'zh': `/zh/states/${params.state}`,
        'es': `/es/states/${params.state}`,
        'fr': `/fr/states/${params.state}`,
        'de': `/de/states/${params.state}`,
        'pt': `/pt/states/${params.state}`,
      }
    }
  }
}
```

### Schema.org JSON-LD
- **Homepage:** `WebSite` + `SiteNavigationElement` + `FAQPage`
- **Lender pages:** `FinancialProduct` + `Organization` + `BreadcrumbList`
- **State pages:** `BreadcrumbList` + `FAQPage`
- **Calculator:** `WebApplication` + `BreadcrumbList`

### Sitemap Generation (`/app/sitemap.ts`)
```ts
// Generate sitemap entries for:
// - All 50 states
// - All lenders (from Google Sheet)
// - All loan types (static list)
// - Calculator
// - All locale variants (8 languages × N pages)
```

---

## UI/UX Guidelines

### Color Palette (Soft Pastel)
```css
--bg-primary:     #f0f4ff;   /* soft blue-lavender */
--bg-card:        #ffffff;
--bg-accent:      #e8f4f8;   /* pale teal */
--text-primary:   #1e293b;
--text-secondary: #64748b;
--accent-green:   #10b981;   /* rate positive */
--accent-red:     #ef4444;   /* rate negative */
--border:         #e2e8f0;
--shadow:         0 1px 3px rgba(0,0,0,0.08);
```

### Layout
- Mobile-first grid: single column on mobile, 2-col on tablet, 3-col on desktop
- Sticky top nav with: Logo | Loan Types | States | Lenders | Calculator | Language switcher
- Hero section: large rate display cards (30yr, 15yr, ARM, FHA) with trend arrows
- Rate cards show: current rate %, change from last week, APR, points
- Chart below hero: 90-day rate trend line (FRED data)
- Lender table: sortable by rate, filterable by state/loan type
- Footer: Visitor counter (Today: X | Total: X), disclaimer, language links

### Components
```
components/
  RateCard.tsx          — single loan type rate display
  RateChart.tsx         — Chart.js line chart with FRED data
  LenderTable.tsx       — sortable/filterable lender comparison
  Calculator.tsx        — mortgage payment calculator
  StateMap.tsx          — US map with rate heat overlay (SVG)
  VisitorCounter.tsx    — footer visitor counter
  AdPlaceholder.tsx     — Adsterra ad slot wrapper
  LanguageSwitcher.tsx  — dropdown for 8 locales
  SchemaLD.tsx          — JSON-LD injector component
  Breadcrumb.tsx        — SEO breadcrumb nav
```

---

## i18n Requirements

**Supported languages:** en, ko, ja, zh, es, fr, de, pt

### Implementation
```
Use next-intl (preferred over next-i18next for App Router):
  npm install next-intl

Locale files: messages/[locale].json
URL structure: /[locale]/... (e.g., /ko/states/california)
Default locale: en (no prefix or with prefix, configure in next.config.js)
```

### Translation Keys (minimum required)
```json
{
  "nav.home": "Home",
  "nav.lenders": "Lenders",
  "nav.states": "States",
  "nav.calculator": "Calculator",
  "hero.title": "Today's Mortgage Rates",
  "hero.subtitle": "Compare rates from top lenders",
  "rates.30yr": "30-Year Fixed",
  "rates.15yr": "15-Year Fixed",
  "rates.arm": "5/1 ARM",
  "rates.fha": "FHA Loan",
  "rates.va": "VA Loan",
  "calculator.title": "Mortgage Calculator",
  "calculator.loanAmount": "Loan Amount",
  "calculator.downPayment": "Down Payment",
  "calculator.interestRate": "Interest Rate",
  "calculator.loanTerm": "Loan Term",
  "calculator.calculate": "Calculate",
  "calculator.monthlyPayment": "Monthly Payment",
  "footer.visitorToday": "Visitors today",
  "footer.visitorTotal": "Total visitors",
  "footer.disclaimer": "Rates shown are for informational purposes only.",
  "footer.lastUpdated": "Last updated"
}
```

All 8 locale JSON files must be complete before M3 milestone.

---

## Ad Integration (Adsterra)

### Placement Strategy
```jsx
// 1. Social Bar — in <head> (loads on all pages)
// TODO: Replace with actual Adsterra Social Bar script when key is available
// <AdsterraSocialBar /> in app/layout.tsx

// 2. Native Banner — immediately below hero section on homepage
// TODO: Replace placeholder div with Adsterra Native Banner script
<div id="adsterra-native-banner" className="my-6">
  {/* TODO: Add Adsterra Native Banner code here */}
  {process.env.NODE_ENV === 'development' && (
    <div className="border-2 border-dashed border-gray-300 p-4 text-center text-gray-400 rounded-lg">
      [Adsterra Native Banner — 300×250]
    </div>
  )}
</div>

// 3. Display Banner — mid-page (between lender table and calculator)
<div id="adsterra-display-mid" className="my-8 flex justify-center">
  {/* TODO: Add Adsterra Display Banner code here */}
  {process.env.NODE_ENV === 'development' && (
    <div className="border-2 border-dashed border-gray-300 p-4 text-center text-gray-400 rounded-lg w-full max-w-2xl">
      [Adsterra Display Banner — 728×90 or 320×50 mobile]
    </div>
  )}
</div>
```

### File: `components/ads/AdsterraSocialBar.tsx`
```tsx
// TODO: Uncomment and replace with actual script when Adsterra key received
export function AdsterraSocialBar() {
  return null; // placeholder
  // return <Script src="https://..." strategy="afterInteractive" />
}
```

---

## Google Sheets Webhook

### Apps Script Setup
1. Create Google Sheet: "MortgageRateWatch Analytics"
2. Add columns: `timestamp, event_type, page, locale, user_agent, referrer`
3. Open Apps Script (Extensions > Apps Script)
4. Deploy as Web App with "Anyone can access"
5. Copy webhook URL to `NEXT_PUBLIC_GS_WEBHOOK_URL`

### Client-side Hook (`lib/analytics.ts`)
```ts
export async function trackEvent(eventType: string, page: string, locale: string) {
  const webhookUrl = process.env.NEXT_PUBLIC_GS_WEBHOOK_URL;
  if (!webhookUrl) return;
  
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        timestamp: new Date().toISOString(),
        event_type: eventType,
        page,
        locale,
        user_agent: navigator.userAgent.slice(0, 100),
        referrer: document.referrer,
      }),
    });
  } catch (_) { /* fail silently */ }
}
```

### Trigger Points
- Page view (every route change)
- Calculator usage
- Lender link click
- Language switch
- Rate alert subscription

---

## Visitor Counter

### Implementation (localStorage + Vercel KV)
```ts
// lib/visitorCounter.ts
// Uses Vercel KV (free tier: 30k requests/month) for total count
// Uses localStorage for "today" tracking (date-keyed)

export async function incrementVisitor(): Promise<{ today: number; total: number }> {
  // 1. Check localStorage for today's count
  const today = new Date().toISOString().split('T')[0];
  const lastDate = localStorage.getItem('mrw_last_date');
  let todayCount = lastDate === today ? parseInt(localStorage.getItem('mrw_today') || '0') : 0;
  todayCount++;
  localStorage.setItem('mrw_last_date', today);
  localStorage.setItem('mrw_today', String(todayCount));
  
  // 2. Increment total via API route
  const res = await fetch('/api/visitor', { method: 'POST' });
  const data = await res.json();
  return { today: todayCount, total: data.total };
}
```

### API Route (`app/api/visitor/route.ts`)
```ts
// Uses Vercel KV or a simple JSON file on Railway if KV not available
// Falls back to a counter stored in a public GitHub Gist
```

### Footer Display
```jsx
<footer className="...">
  <div className="text-xs text-gray-400 text-center mt-4">
    <span>{t('footer.visitorToday')}: <strong>{visitorData.today}</strong></span>
    {' | '}
    <span>{t('footer.visitorTotal')}: <strong>{visitorData.total}</strong></span>
  </div>
</footer>
```

---

## Milestones

### M1 — Project Scaffold (Day 1)
**Tasks:**
- [ ] `gh repo create taeshin11/mortgage-rate-watch --public --clone`
- [ ] `npx create-next-app@latest . --typescript --tailwind --app`
- [ ] Install deps: `npm install chart.js react-chartjs-2 next-intl lucide-react papaparse`
- [ ] Create `feature_list.json`, `claude-progress.txt`, `init.sh`
- [ ] Create `research_history/` folder, add `M1-scaffold.md`
- [ ] Create folder structure (see File Structure section)
- [ ] Set up Tailwind with custom pastel colors in `tailwind.config.ts`
- [ ] Create base layout: `app/layout.tsx` with nav + footer shells
- [ ] Create `.env.local.example`

**Git commit message:** `M1: project scaffold — Next.js 14, Tailwind, i18n setup`
```bash
git add -A && git commit -m "M1: project scaffold — Next.js 14, Tailwind, i18n setup" && git push origin main
```

---

### M2 — Data Layer & FRED Integration (Day 2)
**Tasks:**
- [ ] Register for FRED API key (free) at fred.stlouisfed.org
- [ ] Create `lib/fred.ts` — fetch MORTGAGE30US, MORTGAGE15US, MORTGAGE5US series
- [ ] Create `lib/lenders.ts` — fetch Google Sheet CSV, parse with Papa Parse
- [ ] Create `data/lenders-fallback.json` — static lender data (10+ lenders)
- [ ] Create `data/states.json` — all 50 US states with metadata
- [ ] Create `data/loan-types.json` — loan type definitions
- [ ] Create `app/api/rates/route.ts` — serves rate data to client
- [ ] Create `app/api/visitor/route.ts` — visitor counter endpoint
- [ ] Test FRED data fetch, verify rate parsing
- [ ] Log to `research_history/M2-data-layer.md`

**Git commit message:** `M2: data layer — FRED API, Google Sheets CMS, static data`
```bash
git add -A && git commit -m "M2: data layer — FRED API, Google Sheets CMS, static data" && git push origin main
```

---

### M3 — Homepage & Core UI (Day 3)
**Tasks:**
- [ ] Build homepage `app/[locale]/page.tsx` with rate cards
- [ ] Build `components/RateCard.tsx` — shows rate, trend arrow, APR
- [ ] Build `components/RateChart.tsx` — 90-day trend with Chart.js
- [ ] Build `components/LenderTable.tsx` — sortable, filterable table
- [ ] Build `components/Breadcrumb.tsx`
- [ ] Add all i18n message files (`messages/en.json`, `messages/ko.json`, etc.)
- [ ] Implement `LanguageSwitcher.tsx`
- [ ] Add `components/ads/` placeholder components
- [ ] Add Google Sheets webhook `lib/analytics.ts`
- [ ] Implement `VisitorCounter.tsx` in footer
- [ ] Log to `research_history/M3-homepage.md`

**Git commit message:** `M3: homepage UI — rate cards, chart, lender table, i18n`
```bash
git add -A && git commit -m "M3: homepage UI — rate cards, chart, lender table, i18n" && git push origin main
```

---

### M4 — Programmatic SEO Pages (Day 4)
**Tasks:**
- [ ] Build `/lenders` index page
- [ ] Build `/lenders/[slug]` — `generateStaticParams` from Google Sheet data
- [ ] Build `/states` index page
- [ ] Build `/states/[state]` — `generateStaticParams` for all 50 states
- [ ] Build `/loan-types` index + all 5 type pages
- [ ] Add `generateMetadata()` to every page with i18n + hreflang
- [ ] Add Schema.org JSON-LD to all pages
- [ ] Generate `app/sitemap.ts` — covers all routes × 8 locales
- [ ] Create `app/robots.ts`
- [ ] Log to `research_history/M4-seo-pages.md`

**Git commit message:** `M4: programmatic SEO pages — states, lenders, loan types, sitemap`
```bash
git add -A && git commit -m "M4: programmatic SEO pages — states, lenders, loan types, sitemap" && git push origin main
```

---

### M5 — Calculator & Compare Tool (Day 5)
**Tasks:**
- [ ] Build `/calculator` page with amortization schedule
- [ ] Build compare tool (client-side, URL params: `/compare?a=lender1&b=lender2`)
- [ ] Add FAQ sections to homepage and state pages (for FAQPage schema)
- [ ] Add rate alert form (Formspree free tier)
- [ ] Log to `research_history/M5-calculator.md`

**Git commit message:** `M5: calculator, compare tool, FAQ sections`
```bash
git add -A && git commit -m "M5: calculator, compare tool, FAQ sections" && git push origin main
```

---

### M6 — Deploy & QA (Day 6)
**Tasks:**
- [ ] Run `npx vercel --prod` — capture production URL
- [ ] Verify all routes render correctly on Vercel
- [ ] Verify sitemap.xml is accessible
- [ ] Verify hreflang tags in page source
- [ ] Verify Schema.org with Google Rich Results Test
- [ ] Verify visitor counter increments
- [ ] Verify Google Sheets webhook receives events
- [ ] Verify Adsterra placeholder divs present in DOM
- [ ] Verify all 8 locales render without errors
- [ ] Log final deployment to `research_history/M6-deploy.md`

**Git commit message:** `M6: production deploy — Vercel, QA complete`
```bash
git add -A && git commit -m "M6: production deploy — Vercel, QA complete" && git push origin main
```

---

## File Structure

```
mortgage-rate-watch/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx                    # Homepage
│   │   ├── lenders/
│   │   │   ├── page.tsx                # Lenders index
│   │   │   └── [slug]/
│   │   │       └── page.tsx            # Lender detail
│   │   ├── states/
│   │   │   ├── page.tsx                # States index
│   │   │   └── [state]/
│   │   │       └── page.tsx            # State detail
│   │   ├── loan-types/
│   │   │   ├── page.tsx
│   │   │   └── [type]/
│   │   │       └── page.tsx
│   │   └── calculator/
│   │       └── page.tsx
│   ├── api/
│   │   ├── rates/
│   │   │   └── route.ts
│   │   └── visitor/
│   │       └── route.ts
│   ├── layout.tsx                      # Root layout
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── RateCard.tsx
│   ├── RateChart.tsx
│   ├── LenderTable.tsx
│   ├── Calculator.tsx
│   ├── VisitorCounter.tsx
│   ├── LanguageSwitcher.tsx
│   ├── Breadcrumb.tsx
│   ├── SchemaLD.tsx
│   └── ads/
│       ├── AdsterraSocialBar.tsx
│       ├── AdsterraNativeBanner.tsx
│       └── AdsterraDisplay.tsx
├── lib/
│   ├── fred.ts
│   ├── lenders.ts
│   ├── analytics.ts
│   └── visitorCounter.ts
├── data/
│   ├── lenders-fallback.json
│   ├── states.json
│   └── loan-types.json
├── messages/
│   ├── en.json
│   ├── ko.json
│   ├── ja.json
│   ├── zh.json
│   ├── es.json
│   ├── fr.json
│   ├── de.json
│   └── pt.json
├── public/
│   └── images/
│       └── lenders/                    # Lender logos
├── research_history/
│   ├── M1-scaffold.md
│   ├── M2-data-layer.md
│   ├── M3-homepage.md
│   ├── M4-seo-pages.md
│   ├── M5-calculator.md
│   └── M6-deploy.md
├── feature_list.json
├── claude-progress.txt
├── init.sh
├── .env.local.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Harness Files Spec

### `feature_list.json`
```json
{
  "project": "mortgage-rate-watch",
  "version": "1.0.0",
  "features": [
    { "id": "F01", "name": "Rate dashboard homepage", "priority": "P0", "status": "TODO", "milestone": "M3" },
    { "id": "F02", "name": "Lender detail pages", "priority": "P0", "status": "TODO", "milestone": "M4" },
    { "id": "F03", "name": "State SEO pages", "priority": "P0", "status": "TODO", "milestone": "M4" },
    { "id": "F04", "name": "Loan type pages", "priority": "P0", "status": "TODO", "milestone": "M4" },
    { "id": "F05", "name": "Mortgage calculator", "priority": "P0", "status": "TODO", "milestone": "M5" },
    { "id": "F06", "name": "Rate trend chart (FRED)", "priority": "P1", "status": "TODO", "milestone": "M3" },
    { "id": "F07", "name": "Rate alert subscription", "priority": "P2", "status": "TODO", "milestone": "M5" },
    { "id": "F08", "name": "Lender compare tool", "priority": "P1", "status": "TODO", "milestone": "M5" },
    { "id": "F09", "name": "Visitor counter", "priority": "P0", "status": "TODO", "milestone": "M3" },
    { "id": "F10", "name": "i18n (8 languages)", "priority": "P0", "status": "TODO", "milestone": "M3" },
    { "id": "F11", "name": "Google Sheets webhook", "priority": "P0", "status": "TODO", "milestone": "M3" },
    { "id": "F12", "name": "Adsterra ad placements", "priority": "P0", "status": "TODO", "milestone": "M3" },
    { "id": "F13", "name": "Schema.org JSON-LD", "priority": "P0", "status": "TODO", "milestone": "M4" },
    { "id": "F14", "name": "Sitemap + robots.txt", "priority": "P0", "status": "TODO", "milestone": "M4" },
    { "id": "F15", "name": "hreflang tags", "priority": "P0", "status": "TODO", "milestone": "M4" },
    { "id": "F16", "name": "FRED API integration", "priority": "P0", "status": "TODO", "milestone": "M2" },
    { "id": "F17", "name": "Google Sheets CMS", "priority": "P1", "status": "TODO", "milestone": "M2" },
    { "id": "F18", "name": "research_history logs", "priority": "P0", "status": "TODO", "milestone": "M1" }
  ]
}
```

### `claude-progress.txt`
```
# MortgageRateWatch — Claude Progress Log
# Format: [TIMESTAMP] [MILESTONE] [STATUS] [NOTES]
# Statuses: STARTED | IN_PROGRESS | COMPLETE | BLOCKED

[START] Project initialized
```

### `init.sh`
```bash
#!/usr/bin/env bash
set -e

echo "=== MortgageRateWatch Init Script ==="

# 1. Create GitHub repo
gh repo create taeshin11/mortgage-rate-watch --public --clone || echo "Repo may already exist"

# 2. Install dependencies
npm install

# 3. Copy env example
cp .env.local.example .env.local || true

# 4. Create research_history folder
mkdir -p research_history

# 5. Initial commit
git add -A
git commit -m "M1: project scaffold — Next.js 14, Tailwind, i18n setup" || true
git push origin main || true

echo "=== Init complete. Edit .env.local with your API keys. ==="
echo "Next steps:"
echo "  1. Add FRED_API_KEY to .env.local"
echo "  2. Create Google Sheet for lender data and add CSV URL"
echo "  3. Deploy Google Apps Script webhook and add URL"
echo "  4. Run: npx vercel --prod"
```

---

## Additional Notes for Claude Code

1. **FRED API call example:**
   ```ts
   const url = `https://api.stlouisfed.org/fred/series/observations?series_id=MORTGAGE30US&api_key=${process.env.FRED_API_KEY}&file_type=json&sort_order=desc&limit=90`;
   ```

2. **State slugs:** Use lowercase hyphenated format (e.g., `new-york`, `california`). Map from `data/states.json` which contains `{ slug, name, abbreviation, population }` for all 50 states.

3. **Lender slugs:** Derived from lender name (lowercase, spaces→hyphens). E.g., `wells-fargo`, `rocket-mortgage`, `chase`.

4. **Static lender data to include (10 minimum):** Wells Fargo, Chase, Bank of America, Rocket Mortgage, United Wholesale Mortgage, loanDepot, Fairway Independent, Guild Mortgage, Caliber Home Loans, Freedom Mortgage.

5. **Rate cards must show:** Rate (%), APR (%), Points, Change from last week (+ or − arrow + basis points), Last updated timestamp.

6. **Calculator must compute:** Monthly P&I payment, Total interest paid, Total payment, Full amortization schedule (downloadable as CSV).

7. **All pages must pass Core Web Vitals:** LCP < 2.5s, CLS < 0.1, FID < 100ms. Optimize images, use `next/image`, lazy-load charts.
