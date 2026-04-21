import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How to Use & FAQ | MortgageRateWatch',
  description: 'Learn how to compare mortgage rates, use our calculator, and find the best loan for your situation. Frequently asked questions about mortgage rates.',
};

export default function HowToUsePage() {
  const faqs = [
    { q: 'What is MortgageRateWatch?', a: 'MortgageRateWatch is a free rate comparison platform that displays current mortgage rates from leading U.S. lenders, updated daily using Federal Reserve data.' },
    { q: 'Are these rates accurate?', a: 'Rates are sourced from Federal Reserve Economic Data (FRED) and updated daily. Individual lender rates vary based on credit score, down payment, and property type. Always confirm rates directly with lenders.' },
    { q: 'What is the difference between APR and interest rate?', a: 'The interest rate is the cost of borrowing the principal loan amount. APR (Annual Percentage Rate) includes the interest rate plus fees, giving a more complete picture of total loan cost.' },
    { q: 'What credit score do I need for a good mortgage rate?', a: 'Generally, a credit score of 740 or above qualifies for the best rates. Scores below 620 may have limited options. A higher score means lower risk for lenders and better rates for you.' },
    { q: 'What is a 30-year vs 15-year mortgage?', a: 'A 30-year mortgage has lower monthly payments but higher total interest cost. A 15-year mortgage has higher monthly payments but you build equity faster and pay significantly less interest overall.' },
    { q: 'What is an ARM loan?', a: 'An Adjustable-Rate Mortgage (ARM) starts with a fixed rate for an initial period (e.g., 5 years), then adjusts periodically based on market conditions. ARMs can be beneficial if you plan to sell or refinance before the adjustment period.' },
    { q: 'How do I use the mortgage calculator?', a: 'Enter your desired loan amount, interest rate, loan term, and down payment. The calculator will show your estimated monthly payment, total interest paid, and an amortization schedule.' },
    { q: 'Can I get pre-approved through MortgageRateWatch?', a: 'No. MortgageRateWatch is a rate comparison and information service. To get pre-approved, contact lenders directly using the rate information from our comparison tables.' },
    { q: 'What are points on a mortgage?', a: 'Points (or discount points) are upfront fees paid to the lender to lower your interest rate. One point equals 1% of the loan amount. Paying points makes sense if you plan to stay in the home long-term.' },
    { q: 'How often are rates updated?', a: 'Our rate data is updated daily on business days. Rates can change multiple times per day based on economic news, Federal Reserve decisions, and bond market movements.' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">How to Use MortgageRateWatch</h1>
      <p className="text-lg text-gray-600 mb-12">Follow these steps to compare mortgage rates and find the best loan for your home purchase or refinance.</p>
      <div className="grid md:grid-cols-2 gap-6 mb-16">
        {[
          { step: '1', title: "Browse Today's Rates", desc: 'Visit the homepage to see current rates for 30-year, 15-year, ARM, FHA, and VA loans side by side.' },
          { step: '2', title: 'Compare Lenders', desc: 'Review our lender comparison table to see rates from top banks and mortgage companies.' },
          { step: '3', title: 'Use the Calculator', desc: 'Enter your loan details to estimate monthly payments, total interest, and compare loan scenarios.' },
          { step: '4', title: 'Check Your State', desc: 'View rates specific to your state, as local market conditions can affect available rates.' },
        ].map((item) => (
          <div key={item.step} className="card p-6">
            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold mb-4">{item.step}</div>
            <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
      <div className="space-y-6">
        {faqs.map((faq, i) => (
          <div key={i} className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
            <p className="text-gray-600 text-sm">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
