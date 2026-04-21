import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import type { Metadata } from 'next';
import Script from 'next/script';
import { FeedbackButton } from '@/components/FeedbackButton';
import { AdSocialBar } from '@/components/ads/AdSocialBar';

type Locale = 'en' | 'ko' | 'ja' | 'zh' | 'es' | 'fr' | 'de' | 'pt';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    metadataBase: new URL('https://mortgage-rate-watch.vercel.app'),
    title: {
      default: "Today's Mortgage Rates — Compare 30yr, 15yr, ARM & FHA | MortgageRateWatch",
      template: '%s | MortgageRateWatch',
    },
    description: "Compare today's mortgage rates from top lenders. Current 30-year fixed, 15-year fixed, ARM, FHA and VA rates updated daily. Free mortgage calculator included.",
    keywords: ['mortgage rates', 'today mortgage rates', '30 year mortgage rate', '15 year mortgage rate', 'FHA rates', 'VA loan rates', 'ARM rates', 'refinance rates', 'mortgage calculator', 'home loan rates'],
    openGraph: {
      title: "Today's Mortgage Rates — MortgageRateWatch",
      description: "Compare current mortgage rates from top U.S. lenders. 30yr, 15yr, ARM, FHA, VA rates updated daily.",
      url: `https://mortgage-rate-watch.vercel.app/${locale}`,
      siteName: 'MortgageRateWatch',
      type: 'website',
      locale: locale,
    },
    twitter: {
      card: 'summary_large_image',
      title: "Today's Mortgage Rates | MortgageRateWatch",
      description: "Free daily mortgage rate comparisons. 30yr, 15yr, ARM, FHA, VA rates from top US lenders.",
    },
    alternates: {
      canonical: `https://mortgage-rate-watch.vercel.app/${locale}`,
      languages: Object.fromEntries(
        ['en', 'ko', 'ja', 'zh', 'es', 'fr', 'de', 'pt'].map((l) => [l, `https://mortgage-rate-watch.vercel.app/${l}`])
      ),
    },
    other: {
      'google-adsense-account': 'ca-pub-7098271335538021',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <Navbar locale={locale} />
      <main className="flex-1">{children}</main>
      <AdSocialBar />
      <Script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7098271335538021" crossOrigin="anonymous" strategy="afterInteractive" />
      <FeedbackButton siteName="MortgageRateWatch" />
      <Footer locale={locale} />
    </NextIntlClientProvider>
  );
}
