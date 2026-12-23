'use client';

import { useState } from 'react';
import { Calculator, Sparkles, TrendingUp } from 'lucide-react';

const COMMUNITY_PSF_AED: Record<string, number> = {
  'Palm Jumeirah': 4_280,
  'Downtown Dubai': 3_190,
  'Dubai Marina': 2_140,
  'Tilal Al Ghaf': 1_890,
  'DAMAC Hills 2': 920,
};

export const LandlordValuationWizard = () => {
  const [community, setCommunity] = useState<string>('Palm Jumeirah');
  const [areaSqFt, setAreaSqFt] = useState<number>(2_200);

  const basePsf = COMMUNITY_PSF_AED[community] ?? 2_000;
  const midEstimate = Math.round(areaSqFt * basePsf);
  const lowEstimate = Math.round(midEstimate * 0.94);
  const highEstimate = Math.round(midEstimate * 1.07);
  const estAnnualRent = Math.round(midEstimate * 0.068);

  return (
    <section className="max-w-4xl mx-auto px-6 mb-10">
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/60 p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E31E24] mb-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          Instant DLD Valuation Estimator
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white mb-6">
          Estimate Your Property&apos;s Market Value &amp; Annual Yield
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label htmlFor="val-community" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
              Dubai Community
            </label>
            <select
              id="val-community"
              value={community}
              onChange={(e) => setCommunity(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white"
            >
              {Object.keys(COMMUNITY_PSF_AED).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-bold mb-1.5">
              <label htmlFor="val-sqft" className="text-zinc-700 dark:text-zinc-300">
                Built-Up Area (sq.ft)
              </label>
              <span className="font-mono text-[#E31E24]">{areaSqFt.toLocaleString()} sq.ft</span>
            </div>
            <input
              id="val-sqft"
              type="range"
              min={500}
              max={12_000}
              step={100}
              value={areaSqFt}
              onChange={(e) => setAreaSqFt(Number(e.target.value))}
              className="w-full accent-[#E31E24] cursor-pointer mt-2"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              <Calculator className="w-3.5 h-3.5 text-[#E31E24]" />
              Estimated Sale Range
            </div>
            <p className="text-lg sm:text-xl font-black font-mono text-zinc-900 dark:text-white mt-1">
              AED {lowEstimate.toLocaleString()} – {highEstimate.toLocaleString()}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
              Projected Annual Rent
            </div>
            <p className="text-lg sm:text-xl font-black font-mono text-emerald-600 dark:text-emerald-400 mt-1">
              AED {estAnnualRent.toLocaleString()} / yr
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
