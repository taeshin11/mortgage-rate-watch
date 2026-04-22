import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { RateCard } from '@/components/RateCard';
import { RateChart } from '@/components/RateChart';
import { LenderTable } from '@/components/LenderTable';
import { AdsterraNativeBanner } from '@/components/ads/AdsterraNativeBanner';
import { AdsterraDisplay } from '@/components/ads/AdsterraDisplay';
import { SchemaLD } from '@/components/SchemaLD';
import { fetchFredSeries } from '@/lib/fred';
import { getLenders } from '@/lib/lenders';
import { routing } from '@/i18n/routing';

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    title: t('homeTitle'),
    description: t('homeDesc'),
    alternates: {
      canonical: `https://mortgage-rate-watch.vercel.app/${locale}`,
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
    },
  };
}

function FAQSection() {
  const faqs = [
    { q: 'What is a good mortgage rate today?', a: 'A good mortgage rate today depends on loan type and credit score. The average 30-year fixed rate is around 6.50-6.75% as of April 2026, down from 7%+ peaks as the Fed cut rates to 3.875%. Borrowers with excellent credit (760+) typically qualify for rates below the national average.' },
    { q: 'How do I get the lowest mortgage rate?', a: 'To get the lowest rate: improve your credit score above 760, make a 20%+ down payment, compare multiple lenders, consider buying points, and choose a shorter loan term.' },
    { q: 'What is the difference between APR and interest rate?', a: 'The interest rate is the cost of borrowing the principal. APR (Annual Percentage Rate) includes the interest rate plus other fees, giving a more complete picture of the loan cost.' },
    { q: 'How often do mortgage rates change?', a: 'Mortgage rates can change daily or even multiple times per day in response to economic data and Federal Reserve policy decisions.' },
    { q: 'Should I lock my mortgage rate?', a: "Rate locks typically last 30-60 days and protect you from rate increases. If rates are rising or you've found an acceptable rate, locking in makes sense." },
  ];

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <details key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <summary className="p-5 font-semibold text-gray-800 cursor-pointer hover:text-blue-700 list-none flex justify-between items-center">
              {faq.q}
              <span className="text-gray-400 text-lg ml-4">+</span>
            </summary>
            <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const [data30, data15, dataArm, lenders] = await Promise.all([
    fetchFredSeries('MORTGAGE30US', 90),
    fetchFredSeries('MORTGAGE15US', 90),
    fetchFredSeries('MORTGAGE5US', 90),
    getLenders(),
  ]);

  const sorted30 = [...data30].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const sorted15 = [...data15].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const sortedArm = [...dataArm].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const rate30 = parseFloat(sorted30[0]?.value ?? '6.82');
  const rate15 = parseFloat(sorted15[0]?.value ?? '6.19');
  const rateArm = parseFloat(sortedArm[0]?.value ?? '6.08');
  const rateFha = parseFloat((rate30 - 0.3).toFixed(3));

  const prevRate30 = parseFloat(sorted30[1]?.value ?? '6.87');
  const prevRate15 = parseFloat(sorted15[1]?.value ?? '6.24');
  const prevRateArm = parseFloat(sortedArm[1]?.value ?? '6.13');
  const lastUpdated = sorted30[0]?.date ?? new Date().toISOString().split('T')[0];

  const chartData30 = [...data30].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const chartData15 = [...data15].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const chartDataArm = [...dataArm].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'MortgageRateWatch',
    url: 'https://mortgage-rate-watch.vercel.app',
    description: "Compare today's mortgage rates from top lenders.",
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is a good mortgage rate today?',
        acceptedAnswer: { '@type': 'Answer', text: 'The average 30-year fixed rate is around 6.75-7.00%.' },
      },
      {
        '@type': 'Question',
        name: 'How do I get the lowest mortgage rate?',
        acceptedAnswer: { '@type': 'Answer', text: 'Improve credit score above 760, make 20%+ down payment, and compare multiple lenders.' },
      },
    ],
  };

  return (
    <>
      <SchemaLD schema={websiteSchema} />
      <SchemaLD schema={faqSchema} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Today&apos;s Mortgage Rates</h1>
          <p className="text-blue-200 text-lg mb-2">Compare rates from top lenders — updated daily</p>
          <p className="text-blue-300 text-sm">Data as of {lastUpdated} · Source: Federal Reserve (FRED)</p>
        </div>
      </section>

      {/* Rate Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <RateCard label="30-Year Fixed" rate={rate30} previousRate={prevRate30} lastUpdated={lastUpdated} color="blue" />
          <RateCard label="15-Year Fixed" rate={rate15} previousRate={prevRate15} lastUpdated={lastUpdated} color="green" />
          <RateCard label="5/1 ARM" rate={rateArm} previousRate={prevRateArm} lastUpdated={lastUpdated} color="purple" />
          <RateCard label="FHA Loan" rate={rateFha} lastUpdated={lastUpdated} color="orange" />
        </div>
      </section>

      {/* Native Ad */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdsterraNativeBanner />
      </div>

      {/* Chart */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <RateChart
          data30={chartData30}
          data15={chartData15}
          dataArm={chartDataArm}
          title="90-Day Rate Trend · Source: Federal Reserve Economic Data (FRED)"
        />
      </section>

      {/* Display Ad */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdsterraDisplay />
      </div>

      {/* Lender Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <LenderTable lenders={lenders} locale={locale} />
      </section>

      {/* FAQ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <FAQSection />
      </div>
    </>
  );
}
