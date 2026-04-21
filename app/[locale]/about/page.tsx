import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | MortgageRateWatch',
  description: 'Learn about MortgageRateWatch — your trusted source for daily mortgage rate comparisons across 30-year, 15-year, ARM, FHA, and VA loans.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">About MortgageRateWatch</h1>
      <div className="prose prose-gray max-w-none space-y-6 text-gray-700">
        <p className="text-lg">MortgageRateWatch is a free, independent financial information service dedicated to helping American homebuyers and refinancers make informed decisions by providing daily mortgage rate data from top U.S. lenders.</p>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8">Our Mission</h2>
        <p>We believe that access to transparent, up-to-date mortgage rate information is a right, not a privilege. Our platform aggregates data from leading banks, credit unions, and mortgage brokers so you can compare rates without signing up, logging in, or providing personal information.</p>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8">What We Track</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>30-Year Fixed Mortgage Rates</li>
          <li>15-Year Fixed Mortgage Rates</li>
          <li>5/1 Adjustable Rate Mortgages (ARM)</li>
          <li>FHA Loan Rates</li>
          <li>VA Loan Rates</li>
          <li>Jumbo Loan Rates</li>
        </ul>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8">Data Sources</h2>
        <p>Our rate data is sourced from the Federal Reserve Economic Data (FRED) published by the Federal Reserve Bank of St. Louis, supplemented by publicly available rate information from major U.S. mortgage lenders. All data is updated daily.</p>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8">Contact Us</h2>
        <p>For inquiries, partnerships, or data corrections, please reach out at: <strong>support@mortgageratewatch.com</strong></p>
        <p className="text-sm text-gray-500 mt-8">MortgageRateWatch is not a lender and does not offer mortgage products. The rates displayed are for informational purposes only and are subject to change without notice.</p>
      </div>
    </div>
  );
}
