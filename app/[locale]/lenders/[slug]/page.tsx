import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SchemaLD } from '@/components/SchemaLD';
import { getLenders, getLenderBySlug } from '@/lib/lenders';
import { fetchFredSeries } from '@/lib/fred';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { ExternalLink, TrendingDown, TrendingUp } from 'lucide-react';

export async function generateStaticParams() {
  const lenders = await getLenders();
  return routing.locales.flatMap((locale) =>
    lenders.map((lender) => ({ locale, slug: lender.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const lender = await getLenderBySlug(slug);
  if (!lender) return {};

  return {
    title: `${lender.name} Mortgage Rates Today | MortgageRateWatch`,
    description: `Compare ${lender.name} mortgage rates. Current 30-year fixed at ${lender.rate30yr}%, 15-year fixed at ${lender.rate15yr}%, and ARM rates.`,
    alternates: {
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}/lenders/${slug}`])),
    },
  };
}

export default async function LenderDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const lender = await getLenderBySlug(slug);

  if (!lender) notFound();

  const data30 = await fetchFredSeries('MORTGAGE30US', 52);
  const sorted = [...data30].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const currentNational = parseFloat(sorted[0]?.value ?? '6.82');
  const diff30 = parseFloat((lender.rate30yr - currentNational).toFixed(3));

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FinancialProduct',
    name: `${lender.name} Mortgage`,
    provider: { '@type': 'Organization', name: lender.name },
    annualPercentageRate: lender.rate30yr,
    feesAndCommissionsSpecification: '0 points',
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `https://mortgage-rate-watch.vercel.app/${locale}` },
        { '@type': 'ListItem', position: 2, name: 'Lenders', item: `https://mortgage-rate-watch.vercel.app/${locale}/lenders` },
        { '@type': 'ListItem', position: 3, name: lender.name },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `What is ${lender.name}'s current mortgage rate?`,
        acceptedAnswer: { '@type': 'Answer', text: `${lender.name}'s current 30-year fixed rate is ${lender.rate30yr}%, 15-year fixed is ${lender.rate15yr}%, and 5/1 ARM is ${lender.rateArm}%.` },
      },
      {
        '@type': 'Question',
        name: `How does ${lender.name}'s rate compare to the national average?`,
        acceptedAnswer: { '@type': 'Answer', text: `${lender.name}'s 30-year fixed rate of ${lender.rate30yr}% is ${Math.abs(diff30).toFixed(3)}% ${diff30 > 0 ? 'above' : 'below'} the national average of ${currentNational}%.` },
      },
    ],
  };

  return (
    <>
      <SchemaLD schema={schema} />
      <SchemaLD schema={faqSchema} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb
          items={[
            { label: 'Home', href: '' },
            { label: 'Lenders', href: '/lenders' },
            { label: lender.name },
          ]}
          locale={locale}
        />

        <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-4xl">{lender.logo}</span>
              <h1 className="text-3xl font-bold text-gray-900">{lender.name}</h1>
            </div>
            <p className="text-gray-500">Current mortgage rates and product details</p>
          </div>
          {lender.applyUrl && (
            <a
              href={lender.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Apply Now
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Rate Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
          {[
            { label: '30-Year Fixed', rate: lender.rate30yr, highlight: true },
            { label: '15-Year Fixed', rate: lender.rate15yr },
            { label: '5/1 ARM', rate: lender.rateArm },
            { label: 'FHA Loan', rate: lender.rateFha },
            { label: 'VA Loan', rate: lender.rateVa },
          ].map((item) => (
            <div
              key={item.label}
              className={`bg-white rounded-xl border ${item.highlight ? 'border-blue-300 ring-1 ring-blue-200' : 'border-gray-200'} shadow-sm p-5 text-center`}
            >
              <p className="text-sm text-gray-500 mb-1">{item.label}</p>
              <p className={`text-2xl font-bold ${item.highlight ? 'text-blue-700' : 'text-gray-900'}`}>
                {item.rate.toFixed(3)}%
              </p>
              <p className="text-xs text-gray-400 mt-1">APR {(item.rate + 0.15).toFixed(3)}%</p>
            </div>
          ))}
        </div>

        {/* Comparison vs national */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">vs. National Average</h2>
          <div className="flex items-center gap-4">
            <div className="flex-1 bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500">National Average (30yr)</p>
              <p className="text-2xl font-bold text-gray-900">{currentNational.toFixed(3)}%</p>
            </div>
            <div className={`flex-1 rounded-lg p-4 text-center ${diff30 <= 0 ? 'bg-emerald-50' : 'bg-red-50'}`}>
              <p className="text-sm text-gray-500">{lender.name} Difference</p>
              <p className={`text-2xl font-bold flex items-center justify-center gap-1 ${diff30 <= 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                {diff30 <= 0 ? <TrendingDown className="w-5 h-5" /> : <TrendingUp className="w-5 h-5" />}
                {diff30 > 0 ? '+' : ''}{diff30.toFixed(3)}%
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: `What is ${lender.name}'s current mortgage rate?`,
                a: `${lender.name}'s current 30-year fixed rate is ${lender.rate30yr}%, 15-year fixed is ${lender.rate15yr}%, and 5/1 ARM is ${lender.rateArm}%. Rates are subject to change and depend on creditworthiness.`,
              },
              {
                q: `How does ${lender.name} compare to other lenders?`,
                a: `${lender.name}'s 30-year fixed rate of ${lender.rate30yr}% is ${Math.abs(diff30).toFixed(3)}% ${diff30 > 0 ? 'above' : 'below'} the national average of ${currentNational}%. Compare multiple lenders to find your best rate.`,
              },
              {
                q: `What loan types does ${lender.name} offer?`,
                a: `${lender.name} offers conventional fixed-rate mortgages (30yr, 15yr), adjustable-rate mortgages (ARM), FHA loans, and VA loans.`,
              },
            ].map((faq, i) => (
              <details key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <summary className="p-5 font-semibold text-gray-800 cursor-pointer hover:text-blue-700 list-none flex justify-between items-center">
                  {faq.q}
                  <span className="text-gray-400 text-lg ml-4">+</span>
                </summary>
                <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link href={`/${locale}/lenders`} className="text-blue-600 hover:text-blue-800 text-sm">
            ← Back to all lenders
          </Link>
        </div>
      </div>
    </>
  );
}
