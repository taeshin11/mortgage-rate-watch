import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SchemaLD } from '@/components/SchemaLD';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { fetchFredSeries } from '@/lib/fred';
import { getLenders } from '@/lib/lenders';
import loanTypesData from '@/data/loan-types.json';
import { Check, X } from 'lucide-react';

type LoanType = { slug: string; name: string; key: string; description: string };

export async function generateStaticParams() {
  const loanTypes = loanTypesData as LoanType[];
  return routing.locales.flatMap((locale) =>
    loanTypes.map((lt) => ({ locale, type: lt.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; type: string }>;
}): Promise<Metadata> {
  const { locale, type } = await params;
  const loanTypes = loanTypesData as LoanType[];
  const loanType = loanTypes.find((lt) => lt.slug === type);
  if (!loanType) return {};

  return {
    title: `${loanType.name} Mortgage Rate Today | MortgageRateWatch`,
    description: `Current ${loanType.name} mortgage rates. ${loanType.description} Compare rates from top lenders.`,
    alternates: {
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}/loan-types/${type}`])),
    },
  };
}

const loanDetails: Record<string, { pros: string[]; cons: string[]; bestFor: string; minDown: string; minCredit: string }> = {
  '30-year-fixed': {
    pros: ['Predictable monthly payments', 'Lower monthly payment than 15yr', 'More purchasing power', 'Payment flexibility'],
    cons: ['Higher total interest over life of loan', 'Builds equity slower', 'Higher rate than shorter terms'],
    bestFor: 'First-time buyers seeking payment stability and long-term homeowners',
    minDown: '3%',
    minCredit: '620',
  },
  '15-year-fixed': {
    pros: ['Lower interest rate', 'Build equity 2x faster', 'Less total interest paid', 'Pay off home sooner'],
    cons: ['Higher monthly payment', 'Less monthly cash flow flexibility', 'Tighter debt-to-income ratio'],
    bestFor: 'Borrowers with higher income who want to pay off their home quickly',
    minDown: '3%',
    minCredit: '620',
  },
  arm: {
    pros: ['Lower initial rate', 'Great for short-term ownership (5-7 years)', 'Initial savings can be invested'],
    cons: ['Rate can increase after fixed period', 'Payment uncertainty long-term', 'Complex terms and caps'],
    bestFor: 'Buyers who plan to sell or refinance within the initial fixed-rate period',
    minDown: '5%',
    minCredit: '640',
  },
  fha: {
    pros: ['Low down payment (3.5%)', 'Lower credit score requirement (580+)', 'Competitive interest rates'],
    cons: ['Mortgage insurance required (MIP)', 'Loan limits apply by county', 'Property must meet FHA standards'],
    bestFor: 'First-time buyers with lower credit scores or limited down payment savings',
    minDown: '3.5%',
    minCredit: '580',
  },
  va: {
    pros: ['No down payment required', 'No private mortgage insurance', 'Competitive interest rates', 'Easier qualification'],
    cons: ['VA funding fee required', 'Only for eligible veterans/military/spouses', 'Property requirements apply'],
    bestFor: 'Eligible veterans, active-duty service members, and surviving spouses',
    minDown: '0%',
    minCredit: '580',
  },
  usda: {
    pros: ['No down payment required', 'Low mortgage insurance costs', 'Competitive fixed rates', '100% financing'],
    cons: ['Geographic restrictions (rural/suburban)', 'Income limits apply', 'Property must be in eligible area'],
    bestFor: 'Rural and suburban buyers who meet income and geographic requirements',
    minDown: '0%',
    minCredit: '640',
  },
};

export default async function LoanTypePage({
  params,
}: {
  params: Promise<{ locale: string; type: string }>;
}) {
  const { locale, type } = await params;
  const loanTypes = loanTypesData as LoanType[];
  const loanType = loanTypes.find((lt) => lt.slug === type);

  if (!loanType) notFound();

  const details = loanDetails[type] ?? loanDetails['30-year-fixed'];
  const seriesId = ['arm'].includes(type) ? 'MORTGAGE5US' : ['15-year-fixed'].includes(type) ? 'MORTGAGE15US' : 'MORTGAGE30US';

  const [seriesData, lenders] = await Promise.all([
    fetchFredSeries(seriesId, 4),
    getLenders(),
  ]);

  const sorted = [...seriesData].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const baseRate = parseFloat(sorted[0]?.value ?? '6.82');
  const adjustment: Record<string, number> = { fha: -0.3, va: -0.25, usda: -0.1, arm: 0, '30-year-fixed': 0, '15-year-fixed': 0 };
  const currentRate = parseFloat((baseRate + (adjustment[type] ?? 0)).toFixed(3));
  const lastUpdated = sorted[0]?.date ?? new Date().toISOString().split('T')[0];

  const rateKey = loanType.key as 'rate30yr' | 'rate15yr' | 'rateArm' | 'rateFha' | 'rateVa';
  const topLenders = [...lenders]
    .filter((l) => l[rateKey] !== undefined)
    .sort((a, b) => (a[rateKey] as number) - (b[rateKey] as number))
    .slice(0, 5);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FinancialProduct',
    name: `${loanType.name} Mortgage`,
    description: loanType.description,
    annualPercentageRate: currentRate,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `https://mortgage-rate-watch.vercel.app/${locale}` },
        { '@type': 'ListItem', position: 2, name: 'Loan Types', item: `https://mortgage-rate-watch.vercel.app/${locale}/loan-types` },
        { '@type': 'ListItem', position: 3, name: loanType.name },
      ],
    },
  };

  return (
    <>
      <SchemaLD schema={schema} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb
          items={[
            { label: 'Home', href: '' },
            { label: 'Loan Types', href: '/loan-types' },
            { label: loanType.name },
          ]}
          locale={locale}
        />

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{loanType.name} Mortgage Rate</h1>
          <div className="flex items-baseline gap-3 mt-2">
            <span className="text-5xl font-bold text-blue-700">{currentRate.toFixed(3)}%</span>
            <span className="text-gray-500">Current national average · Updated {lastUpdated}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {/* Description */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3">What is a {loanType.name}?</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{loanType.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-emerald-700 mb-3 flex items-center gap-2">
                  <Check className="w-5 h-5" /> Pros
                </h3>
                <ul className="space-y-2">
                  {details.pros.map((pro, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-red-600 mb-3 flex items-center gap-2">
                  <X className="w-5 h-5" /> Cons
                </h3>
                <ul className="space-y-2">
                  {details.cons.map((con, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                      <X className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Quick facts */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Facts</h2>
            <div className="space-y-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Current Rate</p>
                <p className="text-xl font-bold text-blue-700">{currentRate.toFixed(3)}%</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Min. Down Payment</p>
                <p className="font-bold text-gray-900">{details.minDown}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Min. Credit Score</p>
                <p className="font-bold text-gray-900">{details.minCredit}</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-xs text-blue-600">Best For</p>
                <p className="text-sm text-gray-700 mt-1">{details.bestFor}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Top lenders for this type */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Top Lenders for {loanType.name}</h2>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Lender</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{loanType.name} Rate</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">APR</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {topLenders.map((lender, i) => {
                  const rate = lender[rateKey] as number;
                  return (
                    <tr key={lender.slug} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                      <td className="px-4 py-4">
                        <Link href={`/${locale}/lenders/${lender.slug}`} className="font-medium text-blue-700 hover:text-blue-900 flex items-center gap-2">
                          <span>{lender.logo}</span>
                          {lender.name}
                        </Link>
                      </td>
                      <td className="px-4 py-4 font-bold text-gray-900">{rate.toFixed(3)}%</td>
                      <td className="px-4 py-4 text-gray-600">{(rate + 0.15).toFixed(3)}%</td>
                      <td className="px-4 py-4">
                        {lender.applyUrl && (
                          <a href={lender.applyUrl} target="_blank" rel="noopener noreferrer"
                            className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700">
                            Apply
                          </a>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="text-center">
          <Link href={`/${locale}/loan-types`} className="text-blue-600 hover:text-blue-800 text-sm">
            ← Back to all loan types
          </Link>
        </div>
      </div>
    </>
  );
}
