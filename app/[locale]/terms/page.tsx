import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | MortgageRateWatch',
  description: 'Terms of Service for MortgageRateWatch. Read our terms and conditions for using our mortgage rate comparison service.',
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: April 13, 2026</p>
      <div className="space-y-8 text-gray-700">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Acceptance of Terms</h2>
          <p>By accessing MortgageRateWatch (&quot;the Service&quot;), you agree to these Terms of Service. If you do not agree, please do not use the Service.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Service Description</h2>
          <p>MortgageRateWatch provides mortgage rate comparison information for educational and informational purposes only. We are not a mortgage lender, broker, or financial advisor. The rates displayed are aggregated from public sources and may differ from rates available to individual borrowers.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Disclaimer of Financial Advice</h2>
          <p>Nothing on this site constitutes financial, legal, or mortgage advice. Always consult with a licensed mortgage professional, financial advisor, or attorney before making mortgage decisions. Past rate trends do not guarantee future rates.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Accuracy of Information</h2>
          <p>While we strive for accuracy, mortgage rates change frequently and displayed rates may not reflect current market conditions. We make no warranties regarding the completeness, accuracy, or reliability of rate information.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Prohibited Uses</h2>
          <p>You may not: use automated tools to scrape data from our site, reproduce our content without permission, use the service for commercial data aggregation, or attempt to interfere with site functionality.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Limitation of Liability</h2>
          <p>MortgageRateWatch shall not be liable for any damages arising from use of the service, reliance on rate information, or decisions made based on information provided herein. Maximum liability is limited to $100 USD.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Intellectual Property</h2>
          <p>All content, design, and functionality of MortgageRateWatch is protected by copyright. Rate data sourced from FRED is subject to the Federal Reserve&apos;s terms of use.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Governing Law</h2>
          <p>These terms are governed by the laws of the United States. Any disputes shall be resolved in the courts of the United States.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Changes to Terms</h2>
          <p>We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the new terms.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">10. Contact</h2>
          <p>For terms-related questions: <strong>legal@mortgageratewatch.com</strong></p>
        </section>
      </div>
    </div>
  );
}
