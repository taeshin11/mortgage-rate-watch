'use client';

import { useState } from 'react';
import type { Lender } from '@/lib/lenders';
import { useSearchParams } from 'next/navigation';
import { TrendingDown, TrendingUp } from 'lucide-react';

interface CompareClientProps {
  lenders: Lender[];
  locale: string;
}

export function CompareClient({ lenders, locale }: CompareClientProps) {
  const [lenderA, setLenderA] = useState<string>(lenders[0]?.slug ?? '');
  const [lenderB, setLenderB] = useState<string>(lenders[1]?.slug ?? '');

  const lA = lenders.find((l) => l.slug === lenderA);
  const lB = lenders.find((l) => l.slug === lenderB);

  const rateTypes: { key: keyof Lender; label: string }[] = [
    { key: 'rate30yr', label: '30-Year Fixed' },
    { key: 'rate15yr', label: '15-Year Fixed' },
    { key: 'rateArm', label: '5/1 ARM' },
    { key: 'rateFha', label: 'FHA Loan' },
    { key: 'rateVa', label: 'VA Loan' },
  ];

  return (
    <div className="space-y-6">
      {/* Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Lender A</label>
          <select
            value={lenderA}
            onChange={(e) => setLenderA(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white"
          >
            {lenders.map((l) => (
              <option key={l.slug} value={l.slug}>{l.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Lender B</label>
          <select
            value={lenderB}
            onChange={(e) => setLenderB(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white"
          >
            {lenders.map((l) => (
              <option key={l.slug} value={l.slug}>{l.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Table */}
      {lA && lB && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-100">
            <div className="px-6 py-4 text-sm font-semibold text-gray-500 uppercase">Rate Type</div>
            <div className="px-6 py-4 text-center">
              <span className="text-xl">{lA.logo}</span>
              <p className="font-bold text-gray-900">{lA.name}</p>
            </div>
            <div className="px-6 py-4 text-center">
              <span className="text-xl">{lB.logo}</span>
              <p className="font-bold text-gray-900">{lB.name}</p>
            </div>
          </div>

          {rateTypes.map((rt, i) => {
            const rateA = lA[rt.key] as number;
            const rateB = lB[rt.key] as number;
            const diff = parseFloat((rateA - rateB).toFixed(3));

            return (
              <div key={rt.key} className={`grid grid-cols-3 border-b border-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                <div className="px-6 py-4 text-sm font-medium text-gray-700">{rt.label}</div>
                <div className={`px-6 py-4 text-center font-bold text-lg ${diff < 0 ? 'text-emerald-700 bg-emerald-50/50' : diff > 0 ? 'text-red-600 bg-red-50/50' : 'text-gray-900'}`}>
                  {rateA.toFixed(3)}%
                  {diff < 0 && <span className="text-xs block text-emerald-600">Best rate</span>}
                </div>
                <div className={`px-6 py-4 text-center font-bold text-lg ${diff > 0 ? 'text-emerald-700 bg-emerald-50/50' : diff < 0 ? 'text-red-600 bg-red-50/50' : 'text-gray-900'}`}>
                  {rateB.toFixed(3)}%
                  {diff > 0 && <span className="text-xs block text-emerald-600">Best rate</span>}
                </div>
              </div>
            );
          })}

          {/* Apply row */}
          <div className="grid grid-cols-3 p-4 bg-gray-50">
            <div></div>
            <div className="text-center">
              {lA.applyUrl && (
                <a href={lA.applyUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-block bg-blue-600 text-white text-sm px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Apply at {lA.name}
                </a>
              )}
            </div>
            <div className="text-center">
              {lB.applyUrl && (
                <a href={lB.applyUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-block bg-blue-600 text-white text-sm px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Apply at {lB.name}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
