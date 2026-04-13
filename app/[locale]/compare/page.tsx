import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { SchemaLD } from '@/components/SchemaLD';
import { routing } from '@/i18n/routing';
import { getLenders } from '@/lib/lenders';
import { CompareClient } from '@/components/CompareClient';

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Compare Mortgage Lenders Side by Side | MortgageRateWatch',
    description: 'Compare two mortgage lenders side by side. See rates, fees, and loan types in one view.',
  };
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lenders = await getLenders();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `https://mortgage-rate-watch.vercel.app/${locale}` },
      { '@type': 'ListItem', position: 2, name: 'Compare', item: `https://mortgage-rate-watch.vercel.app/${locale}/compare` },
    ],
  };

  return (
    <>
      <SchemaLD schema={schema} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: 'Home', href: '' }, { label: 'Compare Lenders' }]} locale={locale} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Compare Mortgage Lenders</h1>
          <p className="text-gray-500 mt-2">Select two lenders to compare their rates side by side.</p>
        </div>
        <CompareClient lenders={lenders} locale={locale} />
      </div>
    </>
  );
}
