import Link from 'next/link';
import { ArrowRight, Globe2 } from 'lucide-react';

const GLOBAL_DESKS = [
  {
    city: 'London',
    region: 'UK & Europe Desk',
    focus: 'Prime Palm & Downtown portfolios, GBP/AED structuring',
  },
  {
    city: 'Riyadh',
    region: 'GCC Private Wealth',
    focus: 'Family office bulk allocations & off-plan master launches',
  },
  {
    city: 'Singapore',
    region: 'APAC Advisory',
    focus: 'Tax-efficient yield assets & 10-Year Golden Visa residency',
  },
  {
    city: 'Mumbai',
    region: 'South Asia Desk',
    focus: 'LRS-compliant acquisition advisory & escrow verification',
  },
] as const;

export const GlobalInvestorDesks = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 border-b border-zinc-200 dark:border-zinc-800">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
            <Globe2 className="w-3.5 h-3.5" />
            International Roadshows &amp; Cross-Border Desks
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-white mt-1">
            Serving Global Capital in 4 Financial Hubs
          </h2>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E31E24] hover:underline"
        >
          Request Roadshow Schedule
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GLOBAL_DESKS.map((desk) => (
          <div
            key={desk.city}
            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-5"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#E31E24]">
              {desk.region}
            </span>
            <h3 className="text-lg font-black text-zinc-900 dark:text-white mt-0.5">
              {desk.city}
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
              {desk.focus}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
