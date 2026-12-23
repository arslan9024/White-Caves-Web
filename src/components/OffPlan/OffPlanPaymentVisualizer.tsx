'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarClock, Landmark } from 'lucide-react';

interface PaymentMilestone {
  label: string;
  percentage: number;
  timing: string;
}

const PLAN_PRESETS: Record<string, { name: string; milestones: PaymentMilestone[] }> = {
  '60-40': {
    name: '60 / 40 Standard Handover',
    milestones: [
      { label: 'Booking & DLD Oqood', percentage: 10, timing: 'On Reservation' },
      { label: 'SPA Signing', percentage: 10, timing: 'Within 30 Days' },
      { label: 'Construction Milestones', percentage: 40, timing: '2026 – 2027' },
      { label: 'Handover & Title Deed', percentage: 40, timing: 'Q4 2027' },
    ],
  },
  '80-20': {
    name: '80 / 20 Prime Developer',
    milestones: [
      { label: 'Booking Deposit', percentage: 20, timing: 'On Reservation' },
      { label: 'Construction Linked', percentage: 60, timing: 'Quarterly' },
      { label: 'On Handover', percentage: 20, timing: 'Q2 2028' },
    ],
  },
  'post-handover': {
    name: '50 / 50 Post-Handover (2 Yrs)',
    milestones: [
      { label: 'Down Payment', percentage: 20, timing: 'On Reservation' },
      { label: 'During Construction', percentage: 30, timing: '2026 – 2027' },
      { label: 'On Handover', percentage: 25, timing: 'Q4 2027' },
      { label: 'Post-Handover Installments', percentage: 25, timing: '24 Months' },
    ],
  },
};

export const OffPlanPaymentVisualizer = () => {
  const [unitPriceAed, setUnitPriceAed] = useState<number>(2_400_000);
  const [planKey, setPlanKey] = useState<string>('60-40');

  const activePlan = PLAN_PRESETS[planKey] ?? PLAN_PRESETS['60-40'];

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 border-b border-zinc-200 dark:border-zinc-800">
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/60 p-6 sm:p-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              <CalendarClock className="w-3.5 h-3.5" />
              Interactive Off-Plan Cashflow
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-white mt-1">
              Payment Plan &amp; Handover Visualizer
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {Object.entries(PLAN_PRESETS).map(([key, preset]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPlanKey(key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  planKey === key
                    ? 'bg-[#E31E24] text-white shadow-sm'
                    : 'bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-[#E31E24]'
                }`}
              >
                {preset.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between text-xs font-bold mb-2">
            <label htmlFor="offplan-price" className="text-zinc-700 dark:text-zinc-300">
              Target Unit Price (AED)
            </label>
            <span className="font-mono text-base text-[#E31E24]">
              AED {unitPriceAed.toLocaleString()}
            </span>
          </div>
          <input
            id="offplan-price"
            type="range"
            min={750_000}
            max={20_000_000}
            step={100_000}
            value={unitPriceAed}
            onChange={(e) => setUnitPriceAed(Number(e.target.value))}
            className="w-full accent-[#E31E24] cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {activePlan.milestones.map((m, idx) => {
            const amountAed = Math.round((unitPriceAed * m.percentage) / 100);
            return (
              <div
                key={m.label}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold text-zinc-400 mb-2">
                    <span>STAGE 0{idx + 1}</span>
                    <span className="text-[#E31E24]">{m.percentage}%</span>
                  </div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white">{m.label}</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{m.timing}</p>
                </div>
                <p className="text-lg font-black font-mono text-zinc-900 dark:text-white mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                  AED {amountAed.toLocaleString()}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <Landmark className="w-3.5 h-3.5 text-[#E31E24]" />
            All off-plan payments are deposited into RERA-regulated developer escrow accounts.
          </span>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E31E24] hover:underline"
          >
            Request Official Developer Payment Schedule
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
