import Link from 'next/link';
import { ArrowRight, Award, Calculator, FileCheck2, Landmark, ShieldCheck } from 'lucide-react';

const ADVISORY_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'DLD & Ejari Compliance',
    description:
      'End-to-end Dubai Land Department title deed transfers, Oqood registration, and Ejari attestation with zero administrative friction.',
  },
  {
    icon: Award,
    title: '10-Year UAE Golden Visa',
    description:
      'Dedicated residency eligibility structuring for AED 2M+ property acquisitions, including family sponsorship and banking introductions.',
  },
  {
    icon: Landmark,
    title: 'Escrow & Off-Plan Allocation',
    description:
      'Priority pre-launch access to tier-1 master developments with RERA-regulated escrow verification and milestone tracking.',
  },
  {
    icon: Calculator,
    title: 'Portfolio Yield Optimization',
    description:
      'Data-backed net ROI modeling, service-charge benchmarking, and short-term vs. annual leasing yield comparisons.',
  },
] as const;

export const PrivateClientDesk = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 border-b border-zinc-200 dark:border-zinc-800">
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#E31E24]">
              <FileCheck2 className="w-3.5 h-3.5" />
              White Caves Private Client Desk
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight mt-2">
              Institutional-Grade Advisory for Global Investors
            </h2>
            <p className="text-sm text-zinc-300 mt-2 max-w-2xl leading-relaxed">
              Whether acquiring a flagship Palm Jumeirah residence or structuring a multi-unit yield portfolio, our RERA-certified advisors manage every legal, financial, and residency detail.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E31E24] hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 shadow-lg shadow-red-500/25 transition"
            >
              Book Private Consultation
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 hover:border-zinc-500 bg-zinc-900/80 text-zinc-100 font-bold text-xs uppercase tracking-wider px-5 py-3 transition"
            >
              ROI &amp; Mortgage Calculators
            </Link>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ADVISORY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 hover:border-[#E31E24]/50 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E31E24]/15 border border-[#E31E24]/30 flex items-center justify-center text-[#E31E24] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
