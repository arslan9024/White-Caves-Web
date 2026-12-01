'use client';

import React, { useState } from 'react';
import {
  computePdcEjariBreakdown,
  convertFromAed,
  type SupportedCurrency,
} from '@/utils/currencyConversion.fp';

export interface ComparableUnit {
  id: string;
  title: string;
  cluster: string;
  bedrooms: number;
  annualRentAed: number;
}

interface UnitComparisonDrawerProps {
  units: ComparableUnit[];
  currency?: SupportedCurrency;
}

export function UnitComparisonDrawer({ units, currency = 'AED' }: UnitComparisonDrawerProps) {
  const [cheques, setCheques] = useState<1 | 2 | 4 | 6 | 12>(4);
  const selected = units.slice(0, 3);

  if (selected.length === 0) return null;

  return (
    <aside
      aria-label="Unit Comparison Drawer"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-lg"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">
          Compare Units ({selected.length}/3)
        </h2>
        <select
          aria-label="PDC Cheques"
          value={cheques}
          onChange={(e) => setCheques(Number(e.target.value) as 1 | 2 | 4 | 6 | 12)}
          className="rounded border border-slate-300 px-2 py-1 text-sm"
        >
          <option value={1}>1 Cheque</option>
          <option value={2}>2 Cheques</option>
          <option value={4}>4 Cheques</option>
          <option value={6}>6 Cheques</option>
          <option value={12}>12 Cheques</option>
        </select>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {selected.map((unit) => {
          const breakdown = computePdcEjariBreakdown(unit.annualRentAed, cheques);
          const converted = convertFromAed(unit.annualRentAed, currency);
          return (
            <div key={unit.id} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
              <div className="font-semibold text-slate-900">{unit.title}</div>
              <div className="text-xs text-slate-500">
                {unit.cluster} • {unit.bedrooms} BR
              </div>
              <div className="mt-2 text-sm font-bold text-red-600">
                {currency} {converted.toLocaleString('en-US')} / yr
              </div>
              <div className="mt-1 text-xs text-slate-600">
                Move-in total: AED {breakdown.totalMoveInAed.toLocaleString('en-US')} (incl. Ejari & 5% VAT)
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
