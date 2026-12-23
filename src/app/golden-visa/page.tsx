import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, Building2, Check, Globe2, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GoldenVisaEligibilityChecker } from '@/components/GoldenVisa/GoldenVisaEligibilityChecker';
import { RelocationConciergeChecklist } from '@/components/GoldenVisa/RelocationConciergeChecklist';

export const metadata: Metadata = {
  title: '10-Year UAE Golden Visa by Property Investment | White Caves Real Estate',
  description:
    'Qualify for the 10-Year UAE Golden Visa through AED 2M+ Dubai real estate investment. Full DLD, bank NOC, and family sponsorship advisory by White Caves.',
};

const GOLDEN_VISA_BENEFITS = [
  '10-year renewable UAE residency with zero local sponsor required',
  'Full family sponsorship (spouse, children of any age, and parents)',
  'No 6-month continuous stay requirement to keep residency active',
  'Combine multiple DLD-registered ready or off-plan properties to reach AED 2M',
  'Eligible for mortgaged properties with a bank No Objection Certificate (NOC)',
  'Dedicated White Caves DLD & Amer concierge from title deed to Emirates ID',
] as const;

export default function GoldenVisaPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-red-500/30 bg-red-500/10 text-[#E31E24] text-xs font-bold uppercase tracking-widest">
                <Award className="w-3.5 h-3.5" />
                UAE Investor Residency Advisory
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.1]">
                10-Year UAE Golden Visa via Dubai Real Estate
              </h1>
              <p className="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                Acquire AED 2,000,000+ in prime Dubai residential or commercial assets and secure long-term UAE residency for you and your family, managed end-to-end by White Caves.
              </p>

              <ul className="space-y-3 pt-2">
                {GOLDEN_VISA_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                    <Check className="w-4 h-4 text-[#E31E24] shrink-0 mt-1" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <div>
                  <div className="flex items-center gap-1.5 text-[#E31E24] font-black text-lg">
                    <Building2 className="w-4 h-4" />
                    AED 2M+
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Minimum Portfolio</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[#E31E24] font-black text-lg">
                    <ShieldCheck className="w-4 h-4" />
                    10 Years
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Renewable Term</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[#E31E24] font-black text-lg">
                    <Globe2 className="w-4 h-4" />
                    100%
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Concierge Handled</p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/properties"
                  className="text-xs font-bold uppercase tracking-wider text-[#E31E24] hover:underline"
                >
                  Browse Golden-Visa-Eligible Properties &rarr;
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <GoldenVisaEligibilityChecker />
            </div>
          </div>
        </section>
        <RelocationConciergeChecklist />
      </main>
      <Footer />
    </div>
  );
}
