import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SchemaLD } from '@/components/SchemaLD';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { getLenders } from '@/lib/lenders';
import { fetchFredSeries } from '@/lib/fred';
import statesData from '@/data/states.json';
import { ExternalLink } from 'lucide-react';

type State = { name: string; slug: string; abbr: string };

export async function generateStaticParams() {
  const states = statesData as State[];
  return routing.locales.flatMap((locale) =>
    states.map((state) => ({ locale, state: state.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; state: string }>;
}): Promise<Metadata> {
  const { locale, state: stateSlug } = await params;
  const states = statesData as State[];
  const stateData = states.find((s) => s.slug === stateSlug);
  if (!stateData) return {};

  return {
    title: `${stateData.name} Mortgage Rates Today | MortgageRateWatch`,
    description: `Compare today's mortgage rates in ${stateData.name}. Current 30-year, 15-year, ARM, FHA, and VA rates from top lenders serving ${stateData.abbr}.`,
    alternates: {
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}/states/${stateSlug}`])),
    },
  };
}

export default async function StatePage({
  params,
}: {
  params: Promise<{ locale: string; state: string }>;
}) {
  const { locale, state: stateSlug } = await params;
  const states = statesData as State[];
  const stateData = states.find((s) => s.slug === stateSlug);

  if (!stateData) notFound();

  const [lenders, data30] = await Promise.all([
    getLenders(),
    fetchFredSeries('MORTGAGE30US', 4),
  ]);

  const availableLenders = lenders.filter((l) => {
    if (l.states === 'all') return true;
    if (Array.isArray(l.states)) return l.states.includes(stateData.abbr);
    return false;
  });

  const sorted = [...data30].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const nationalRate = parseFloat(sorted[0]?.value ?? '6.82');
  const lastUpdated = sorted[0]?.date ?? new Date().toISOString().split('T')[0];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `https://mortgage-rate-watch.vercel.app/${locale}` },
      { '@type': 'ListItem', position: 2, name: 'States', item: `https://mortgage-rate-watch.vercel.app/${locale}/states` },
      { '@type': 'ListItem', position: 3, name: stateData.name },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `What is the average mortgage rate in ${stateData.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `The national average 30-year fixed rate is ${nationalRate.toFixed(2)}%. Individual lender rates in ${stateData.name} may vary based on credit score, down payment, and loan amount.`,
        },
      },
      {
        '@type': 'Question',
        name: `Which lenders offer mortgages in ${stateData.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${availableLenders.slice(0, 5).map(l => l.name).join(', ')} and more offer mortgage products in ${stateData.name}.`,
        },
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
            { label: 'States', href: '/states' },
            { label: stateData.name },
          ]}
          locale={locale}
        />

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{stateData.name} Mortgage Rates</h1>
          <p className="text-gray-500 mt-2">
            Compare today&apos;s mortgage rates in {stateData.name} ({stateData.abbr}). Updated {lastUpdated}.
          </p>
        </div>

        {/* National rate card */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-6 mb-8">
          <p className="text-blue-200 text-sm">National Average — 30-Year Fixed</p>
          <p className="text-4xl font-bold mt-1">{nationalRate.toFixed(2)}%</p>
          <p className="text-blue-300 text-sm mt-1">Source: Federal Reserve (FRED) · As of {lastUpdated}</p>
        </div>

        {/* Lender list */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Lenders Available in {stateData.name} ({availableLenders.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {availableLenders.sort((a, b) => a.rate30yr - b.rate30yr).map((lender) => (
            <div key={lender.slug} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span>{lender.logo}</span>
                  <Link href={`/${locale}/lenders/${lender.slug}`} className="font-semibold text-blue-700 hover:text-blue-900">
                    {lender.name}
                  </Link>
                </div>
                <div className="flex gap-4 text-sm text-gray-500">
                  <span>30yr: <strong className="text-gray-900">{lender.rate30yr.toFixed(3)}%</strong></span>
                  <span>15yr: <strong className="text-gray-900">{lender.rate15yr.toFixed(3)}%</strong></span>
                  <span>ARM: <strong className="text-gray-900">{lender.rateArm.toFixed(3)}%</strong></span>
                </div>
              </div>
              {lender.applyUrl && (
                <a
                  href={lender.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Apply <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ: Mortgages in {stateData.name}</h2>
          <div className="space-y-4">
            {[
              {
                q: `What is the average mortgage rate in ${stateData.name}?`,
                a: `The national average 30-year fixed rate is ${nationalRate.toFixed(2)}%. Individual rates in ${stateData.name} vary based on credit score, down payment, and loan amount.`,
              },
              {
                q: `How many lenders are available in ${stateData.name}?`,
                a: `${availableLenders.length} major lenders offer mortgage products in ${stateData.name}, including ${availableLenders.slice(0, 3).map(l => l.name).join(', ')}.`,
              },
              {
                q: `What documents do I need for a mortgage in ${stateData.name}?`,
                a: `Typically you need: proof of income (pay stubs, W-2s), tax returns, bank statements, credit history, and property information. Requirements may vary by lender.`,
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
          <Link href={`/${locale}/states`} className="text-blue-600 hover:text-blue-800 text-sm">
            ← Back to all states
          </Link>
        </div>
      </div>
    </>
  );
}
