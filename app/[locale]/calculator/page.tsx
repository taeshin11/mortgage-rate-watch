import Calculator from '@/components/Calculator';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: 'Mortgage Calculator — Monthly Payment & Amortization | MortgageRateWatch',
  description: 'Free mortgage calculator. Calculate your monthly payment, total interest, and see an amortization breakdown. Works for 30-year, 15-year, and ARM loans.',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Mortgage Calculator',
  description: 'Free mortgage payment calculator with amortization',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0' },
};

export default function CalculatorPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Mortgage Calculator</h1>
      <p className="text-slate-600 mb-8">
        Calculate your monthly mortgage payment, total interest, and see your full cost breakdown
      </p>
      <Calculator defaultRate={6.875} />
      <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-4">How to Use This Calculator</h2>
        <div className="space-y-3 text-sm text-slate-600">
          <p><strong>Home Price:</strong> Enter the full purchase price of the home.</p>
          <p><strong>Down Payment:</strong> The amount you plan to pay upfront. 20% avoids PMI.</p>
          <p><strong>Interest Rate:</strong> Use current rates from our lender table, or enter your quoted rate.</p>
          <p><strong>Loan Term:</strong> 30 years offers lower payments; 15 years saves significantly on interest.</p>
        </div>
      </div>
    </div>
  );
}
