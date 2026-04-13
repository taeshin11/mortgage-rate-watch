#!/usr/bin/env bash
set -e

echo "=== MortgageRateWatch Init Script ==="

# 1. Install dependencies
npm install

# 2. Copy env example
cp .env.local.example .env.local || true

# 3. Create research_history folder
mkdir -p research_history

# 4. Initial commit
git add -A
git commit -m "M1: project scaffold — Next.js 14, Tailwind, i18n setup" || true
git push origin main || true

echo "=== Init complete. Edit .env.local with your API keys. ==="
echo "Next steps:"
echo "  1. Add FRED_API_KEY to .env.local (optional)"
echo "  2. Run: npm run dev"
echo "  3. Deploy: npx vercel --prod --yes"
