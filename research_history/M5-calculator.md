# M5 — Calculator & Compare Tool

**Date:** 2026-04-13
**Status:** COMPLETE

## Calculator (/calculator)

- Input: Home price, down payment (with %), interest rate, loan term (10/15/20/30yr)
- Output: Monthly P&I payment, total interest, total payment
- Visual: Payment breakdown bar chart (principal vs interest)
- Amortization table: month, principal, interest, running balance
- CSV download of amortization schedule

## Compare Tool (/compare)

- Two dropdowns to select any two of 12 lenders
- Side-by-side comparison of 30yr, 15yr, ARM, FHA, VA rates
- Best rate highlighted in green
- Direct apply links for each lender

## FAQ Sections

- Homepage: 5 general mortgage questions
- Lender pages: 3 lender-specific questions with live rate data
- State pages: 3 state-specific questions
- Loan type pages: embedded in page content
- All FAQ sections have FAQPage JSON-LD schema

## Notes

- Calculator is fully client-side (no server requests)
- Amortization calculated with standard PMT formula
- Compare tool uses URL-friendly lender slugs (bookmarkable)
