import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SchemaLD } from '@/components/SchemaLD';
import { routing } from '@/i18n/routing';
import { fetchFredSeries } from '@/lib/fred';
import loanTypesData from '@/data/loan-types.json';

type LoanType = { slug: string; name: string; key: string; description: string };

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  return {
    title: 'Mortgage Loan Types — 30yr, 15yr, ARM, FHA, VA, USDA | MortgageRateWatch',
    description: 'Compare all mortgage loan types. Learn about 30-year fixed, 15-year fixed, adjustable-rate (ARM), FHA, VA, and USDA loans.',
    alternates: {
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}/loan-types`])),
    },
  };
}

const loanTypeDetails = [
  { slug: '30-year-fixed', icon: '🏠', color: 'blue' },
  { slug: '15-year-fixed', icon: '⚡', color: 'green' },
  { slug: 'arm', icon: '📈', color: 'purple' },
  { slug: 'fha', icon: '🏛', color: 'orange' },
  { slug: 'va', icon: '⭐', color: 'red' },
  { slug: 'usda', icon: '🌾', color: 'emerald' },
];

export default async function LoanTypesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loanTypes = loanTypesData as LoanType[];

  const [data30, data15, dataArm] = await Promise.all([
    fetchFredSeries('MORTGAGE30US', 2),
    fetchFredSeries('MORTGAGE15US', 2),
    fetchFredSeries('MORTGAGE5US', 2),
  ]);

  const getLatestRate = (data: { date: string; value: string }[], fallback: number) => {
    const sorted = [...data].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return parseFloat(sorted[0]?.value ?? String(fallback));
  };

  const rate30 = getLatestRate(data30, 6.82);
  const rate15 = getLatestRate(data15, 6.19);
  const rateArm = getLatestRate(dataArm, 6.08);
  const rateMap: Record<string, number> = {
    '30-year-fixed': rate30,
    '15-year-fixed': rate15,
    'arm': rateArm,
    'fha': parseFloat((rate30 - 0.3).toFixed(3)),
    'va': parseFloat((rate30 - 0.25).toFixed(3)),
    'usda': parseFloat((rate30 - 0.1).toFixed(3)),
  };

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `https://mortgage-rate-watch.vercel.app/${locale}` },
      { '@type': 'ListItem', position: 2, name: 'Loan Types', item: `https://mortgage-rate-watch.vercel.app/${locale}/loan-types` },
    ],
  };

  return (
    <>
      <SchemaLD schema={schema} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: 'Home', href: '' }, { label: 'Loan Types' }]} locale={locale} />

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mortgage Loan Types</h1>
          <p className="text-gray-500 mt-2">Compare different mortgage options to find what works best for your situation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loanTypes.map((loanType) => {
            const details = loanTypeDetails.find((d) => d.slug === loanType.slug);
            const rate = rateMap[loanType.slug] ?? rate30;
            return (
              <div key={loanType.slug} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{details?.icon}</span>
                  <div>
                    <h2 className="font-bold text-gray-900">{loanType.name}</h2>
                    <p className="text-2xl font-bold text-blue-700">{rate.toFixed(3)}%</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">{loanType.description}</p>
                <Link
                  href={`/${locale}/loan-types/${loanType.slug}`}
                  className="block text-center text-sm bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Learn More
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
