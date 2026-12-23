import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building, Landmark, Lock, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Family Office & Bulk-Unit Acquisition Desk | White Caves Real Estate LLC',
  description:
    'Institutional-grade off-market floors, bulk residential allocations, and commercial trophy assets in Dubai for family offices and sovereign mandates.',
};

const MANDATE_CAPABILITIES = [
  {
    icon: Building,
    title: 'Full-Floor & Bulk Allocations',
    detail:
      'Direct developer negotiations for 5+ unit residential blocks and full-floor off-plan tranches with institutional discounts.',
  },
  {
    icon: Lock,
    title: 'Off-Market Trophy Pocket Listings',
    detail:
      'Discreet NDA-protected access to Palm Jumeirah signature villas, penthouses, and Grade-A DIFC/Business Bay floors.',
  },
  {
    icon: Landmark,
    title: 'SPV & DIFC / ADGM Structuring',
    detail:
      'Seamless coordination with UAE legal counsel for foundation, SPV, and multi-beneficiary DLD title deed registrations.',
  },
  {
    icon: ShieldCheck,
    title: 'Escrow & Yield Governance',
    detail:
      'RERA-verified escrow due diligence, net yield modeling, and dedicated asset management post-handover.',
  },
] as const;

export default function FamilyOfficePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
            <Landmark className="w-3.5 h-3.5" />
            Institutional &amp; Sovereign Mandates
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mt-2">
            Family Office &amp; Bulk-Unit Acquisition Desk
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
            Bespoke acquisition, structuring, and asset management for ultra-high-net-worth families, private funds, and institutional capital deploying AED 15M+ into Dubai real estate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {MANDATE_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E31E24]/10 border border-[#E31E24]/25 flex items-center justify-center text-[#E31E24] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                  {cap.title}
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                  {cap.detail}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#E31E24]">
              Private Mandate Desk
            </p>
            <p className="text-sm text-zinc-300 mt-1">
              Request our confidential Q4 2026 bulk-allocation &amp; off-market dossier.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#E31E24] hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 shrink-0 transition"
          >
            Request Private Dossier
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
