'use client';
import { useState, useCallback } from 'react';

function calcMonthly(principal: number, annualRate: number, years: number): number {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

function fmt(n: number): string {
  return n.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export default function Calculator({ defaultRate }: { defaultRate: number }) {
  const [form, setForm] = useState({
    homePrice: 400000,
    downPayment: 80000,
    rate: defaultRate,
    years: 30,
  });
  const [result, setResult] = useState<{ monthly: number; totalInterest: number; totalCost: number } | null>(null);

  const calculate = useCallback(() => {
    const principal = form.homePrice - form.downPayment;
    if (principal <= 0) return;
    const monthly = calcMonthly(principal, form.rate, form.years);
    const totalCost = monthly * form.years * 12;
    setResult({
      monthly,
      totalInterest: totalCost - principal,
      totalCost,
    });
  }, [form]);

  const pct = Math.round((form.downPayment / form.homePrice) * 100) || 0;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Home Price</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
              <input
                type="number"
                value={form.homePrice}
                onChange={e => setForm(f => ({ ...f, homePrice: +e.target.value }))}
                className="w-full pl-7 pr-4 py-2.5 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Down Payment ({pct}%)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
              <input
                type="number"
                value={form.downPayment}
                onChange={e => setForm(f => ({ ...f, downPayment: +e.target.value }))}
                className="w-full pl-7 pr-4 py-2.5 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Interest Rate (%)</label>
            <input
              type="number"
              step="0.01"
              value={form.rate}
              onChange={e => setForm(f => ({ ...f, rate: +e.target.value }))}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Loan Term</label>
            <select
              value={form.years}
              onChange={e => setForm(f => ({ ...f, years: +e.target.value }))}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={30}>30 Years</option>
              <option value={15}>15 Years</option>
              <option value={10}>10 Years</option>
            </select>
          </div>
          <button
            onClick={calculate}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Calculate
          </button>
        </div>

        <div>
          {result ? (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
                <p className="text-sm text-blue-600 font-medium mb-1">Monthly Payment</p>
                <p className="text-5xl font-bold text-blue-700">${fmt(result.monthly)}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-xl p-4 text-center">
                  <p className="text-xs text-slate-500 mb-1">Total Interest</p>
                  <p className="text-xl font-bold text-red-500">${fmt(result.totalInterest)}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 text-center">
                  <p className="text-xs text-slate-500 mb-1">Total Cost</p>
                  <p className="text-xl font-bold text-slate-800">${fmt(result.totalCost)}</p>
                </div>
              </div>
              <div className="bg-slate-50 rounded-xl p-4">
                <p className="text-xs text-slate-500 mb-2">Loan breakdown</p>
                <div className="flex rounded-full overflow-hidden h-3">
                  <div
                    style={{ width: `${(((form.homePrice - form.downPayment) / result.totalCost) * 100).toFixed(1)}%` }}
                    className="bg-blue-500"
                  />
                  <div className="flex-1 bg-red-400" />
                </div>
                <div className="flex gap-4 mt-2 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-blue-500 rounded-full inline-block" />Principal
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-red-400 rounded-full inline-block" />Interest
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400 text-center">
              <div>
                <p className="text-5xl mb-3">🏠</p>
                <p className="font-medium">Enter your details and click Calculate</p>
                <p className="text-sm mt-1">See your monthly payment instantly</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
