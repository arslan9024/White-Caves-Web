import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Gift, ShieldCheck, Users } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'VIP Client Referral Program | White Caves Real Estate LLC',
  description:
    'Refer private buyers, landlords, or corporate tenants to White Caves Real Estate LLC and earn verified AED referral rewards upon DLD/Ejari completion.',
};

const REFERRAL_TIERS = [
  {
    tier: 'Residential Leasing',
    reward: 'AED 2,500',
    criteria: 'Verified annual Ejari tenancy ≥ AED 120,000/yr',
  },
  {
    tier: 'Secondary & Off-Plan Sales',
    reward: 'AED 10,000 – 25,000',
    criteria: 'Completed DLD transfer or Oqood registration ≥ AED 2M',
  },
  {
    tier: 'Portfolio & Bulk Acquisitions',
    reward: 'Custom Retainer',
    criteria: 'Multi-unit or family office mandates ≥ AED 15M',
  },
] as const;

export default function ReferralPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
            <Gift className="w-3.5 h-3.5" />
            White Caves VIP Partner Network
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mt-2">
            Earn Verified Rewards for Every Successful Introduction
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
            Introduce buyers, landlords, or relocating executives to our RERA-certified advisory desk. Rewards are disbursed via bank transfer upon DLD or Ejari completion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {REFERRAL_TIERS.map((item) => (
            <div
              key={item.tier}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {item.tier}
                </span>
                <p className="text-2xl sm:text-3xl font-black font-mono text-[#E31E24] mt-2">
                  {item.reward}
                </p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
                  {item.criteria}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-zinc-200/70 dark:border-zinc-800 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Tracked in White Caves CRM
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E31E24]">
              <Users className="w-4 h-4" />
              Ready to Register an Introduction?
            </div>
            <p className="text-sm text-zinc-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              Protected by written referral agreement prior to first viewing.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#E31E24] hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 shrink-0 transition"
          >
            Submit Referral
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
