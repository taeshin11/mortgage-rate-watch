'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { ArrowUpDown, ExternalLink } from 'lucide-react';
import type { Lender } from '@/lib/lenders';

interface LenderTableProps {
  lenders: Lender[];
  locale: string;
}

type SortKey = 'rate30yr' | 'rate15yr' | 'rateArm' | 'rateFha' | 'name';

export function LenderTable({ lenders, locale }: LenderTableProps) {
  const t = useTranslations('lenders');
  const [sortKey, setSortKey] = useState<SortKey>('rate30yr');
  const [sortAsc, setSortAsc] = useState(true);

  const sorted = [...lenders].sort((a, b) => {
    if (sortKey === 'name') {
      return sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    }
    const aVal = (a as unknown as Record<string, number | string>)[sortKey] as number;
    const bVal = (b as unknown as Record<string, number | string>)[sortKey] as number;
    return sortAsc ? aVal - bVal : bVal - aVal;
  });

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const SortHeader = ({ label, sortK }: { label: string; sortK: SortKey }) => (
    <th
      className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-blue-600 select-none"
      onClick={() => handleSort(sortK)}
    >
      <span className="flex items-center gap-1">
        {label}
        <ArrowUpDown className="w-3 h-3" />
      </span>
    </th>
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900">{t('title')}</h2>
        <p className="text-sm text-gray-500 mt-1">{t('subtitle')}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <SortHeader label={t('lender')} sortK="name" />
              <SortHeader label="30yr" sortK="rate30yr" />
              <SortHeader label="15yr" sortK="rate15yr" />
              <SortHeader label="ARM" sortK="rateArm" />
              <SortHeader label="FHA" sortK="rateFha" />
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {t('apply')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {sorted.map((lender, i) => (
              <tr key={lender.slug} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                <td className="px-4 py-4">
                  <Link
                    href={`/${locale}/lenders/${lender.slug}`}
                    className="font-medium text-blue-700 hover:text-blue-900 flex items-center gap-1"
                  >
                    {lender.logo && <span>{lender.logo}</span>}
                    {lender.name}
                  </Link>
                </td>
                <td className="px-4 py-4">
                  <span className="text-gray-900 font-semibold">{lender.rate30yr.toFixed(3)}%</span>
                </td>
                <td className="px-4 py-4">
                  <span className="text-gray-700">{lender.rate15yr.toFixed(3)}%</span>
                </td>
                <td className="px-4 py-4">
                  <span className="text-gray-700">{lender.rateArm.toFixed(3)}%</span>
                </td>
                <td className="px-4 py-4">
                  <span className="text-gray-700">{lender.rateFha.toFixed(3)}%</span>
                </td>
                <td className="px-4 py-4">
                  {lender.applyUrl ? (
                    <a
                      href={lender.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      {t('apply')}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <Link
                      href={`/${locale}/lenders/${lender.slug}`}
                      className="text-xs text-blue-600 hover:text-blue-800"
                    >
                      {t('viewAll')}
                    </Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
