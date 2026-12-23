'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Award, CheckCircle2, Info } from 'lucide-react';

const GOLDEN_VISA_THRESHOLD_AED = 2_000_000;

export const GoldenVisaEligibilityChecker = () => {
  const [propertyValueAed, setPropertyValueAed] = useState<number>(2_500_000);
  const [isMortgaged, setIsMortgaged] = useState<boolean>(false);
  const [includeFamily, setIncludeFamily] = useState<boolean>(true);

  const isEligible = propertyValueAed >= GOLDEN_VISA_THRESHOLD_AED;
  const shortfall = Math.max(0, GOLDEN_VISA_THRESHOLD_AED - propertyValueAed);

  return (
    <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-6 sm:p-8 shadow-sm">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E31E24] mb-2">
        <Award className="w-4 h-4" />
        Instant Eligibility Estimator
      </div>
      <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white mb-6">
        Check Your 10-Year UAE Golden Visa Qualification
      </h2>

      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between text-xs font-bold mb-2">
            <label htmlFor="gv-value" className="text-zinc-700 dark:text-zinc-300">
              Total Dubai Property Portfolio Value (AED)
            </label>
            <span className="font-mono text-sm text-[#E31E24]">
              AED {propertyValueAed.toLocaleString()}
            </span>
          </div>
          <input
            id="gv-value"
            type="range"
            min={500_000}
            max={15_000_000}
            step={100_000}
            value={propertyValueAed}
            onChange={(e) => setPropertyValueAed(Number(e.target.value))}
            className="w-full accent-[#E31E24] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-zinc-400 mt-1">
            <span>AED 500K</span>
            <span className="font-semibold text-zinc-600 dark:text-zinc-300">
              AED 2M Threshold
            </span>
            <span>AED 15M+</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setIsMortgaged((prev) => !prev)}
            className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition cursor-pointer ${
              isMortgaged
                ? 'border-[#E31E24] bg-red-50/60 dark:bg-red-950/30 text-zinc-900 dark:text-white'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            Mortgaged Property: {isMortgaged ? 'Yes (NOC Required)' : 'No (Cash / Paid-Up)'}
          </button>

          <button
            type="button"
            onClick={() => setIncludeFamily((prev) => !prev)}
            className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition cursor-pointer ${
              includeFamily
                ? 'border-[#E31E24] bg-red-50/60 dark:bg-red-950/30 text-zinc-900 dark:text-white'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            Sponsor Spouse &amp; Children: {includeFamily ? 'Included' : 'Individual Only'}
          </button>
        </div>

        <div
          className={`rounded-2xl p-5 border ${
            isEligible
              ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60'
              : 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/60'
          }`}
        >
          <div className="flex items-start gap-3">
            {isEligible ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            )}
            <div className="text-xs leading-relaxed">
              {isEligible ? (
                <>
                  <p className="font-bold text-emerald-900 dark:text-emerald-200 text-sm">
                    Eligible for 10-Year UAE Golden Visa
                  </p>
                  <p className="text-emerald-800 dark:text-emerald-300 mt-1">
                    Your AED {propertyValueAed.toLocaleString()} portfolio meets the DLD AED 2,000,000 minimum threshold.
                    {isMortgaged ? ' Our advisory team will coordinate the bank NOC.' : ''}
                    {includeFamily ? ' Spouse, children, and domestic staff sponsorship supported.' : ''}
                  </p>
                </>
              ) : (
                <>
                  <p className="font-bold text-amber-900 dark:text-amber-200 text-sm">
                    AED {shortfall.toLocaleString()} Below Golden Visa Threshold
                  </p>
                  <p className="text-amber-800 dark:text-amber-300 mt-1">
                    You can combine multiple DLD-registered properties to reach AED 2,000,000, or explore our 2-Year Investor Visa options.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        <Link
          href="/contact"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E31E24] hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-5 shadow-md shadow-red-500/20 transition"
        >
          Request Golden Visa Advisory
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
