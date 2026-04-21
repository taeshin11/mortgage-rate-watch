import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | MortgageRateWatch',
  description: 'Privacy Policy for MortgageRateWatch. Learn how we collect, use, and protect your personal information.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: April 13, 2026</p>
      <div className="space-y-8 text-gray-700">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Information We Collect</h2>
          <p>MortgageRateWatch does not require registration or account creation. We may automatically collect: IP address (anonymized), browser type and version, pages viewed and time spent, referring URLs, and general geographic location (country/state level only). We do not collect names, email addresses, Social Security numbers, or any mortgage application information.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">2. How We Use Information</h2>
          <p>We use collected data solely to: improve site performance and user experience, analyze traffic patterns and popular content, detect and prevent fraudulent or abusive activity, and comply with legal obligations. We do not sell, trade, or rent your information to third parties.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Cookies</h2>
          <p>We use essential cookies to maintain site functionality and analytics cookies (via Google Analytics) to understand site usage. You can disable cookies in your browser settings. Disabling cookies may affect site functionality but will not prevent access to rate information.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Advertising</h2>
          <p>We display advertisements through Google AdSense and may display other third-party ads. These ad networks may use cookies to serve relevant ads. For more information about Google&apos;s advertising practices, visit Google&apos;s Privacy Policy. You can opt out of personalized advertising at <a href="https://www.google.com/settings/ads" className="text-blue-600 hover:underline">google.com/settings/ads</a>.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Third-Party Links</h2>
          <p>Our site links to third-party lender websites and financial information services. We are not responsible for the privacy practices of those sites. We encourage you to review the privacy policies of any third-party sites you visit.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Data Security</h2>
          <p>We implement industry-standard security measures including HTTPS encryption, regular security audits, and access controls. However, no internet transmission is 100% secure.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Children&apos;s Privacy</h2>
          <p>MortgageRateWatch is not directed to children under 13. We do not knowingly collect information from children under 13. If you believe a child has provided us with personal information, contact us and we will delete it.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Contact Us</h2>
          <p>For privacy-related questions: <strong>privacy@mortgageratewatch.com</strong></p>
        </section>
      </div>
    </div>
  );
}
