import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, Factory, Landmark, ShieldCheck, Store } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Dubai Commercial Real Estate & Grade-A Offices | White Caves',
  description:
    'Acquire or lease Grade-A offices, full commercial floors, retail showrooms, and logistics warehouses across DIFC, Business Bay, and JAFZA with White Caves.',
};

const COMMERCIAL_SECTORS = [
  {
    icon: Building2,
    title: 'Grade-A Offices & Full Floors',
    detail:
      'Fitted and shell-and-core corporate headquarters in DIFC, Business Bay, and Downtown Dubai with DED & Free Zone licensing alignment.',
  },
  {
    icon: Store,
    title: 'Prime Retail & F&B Showrooms',
    detail:
      'High-footfall boulevard and waterfront retail units across Dubai Marina, JBR, City Walk, and Palm Jumeirah.',
  },
  {
    icon: Factory,
    title: 'Logistics & Industrial Warehouses',
    detail:
      'Temperature-controlled storage, light-industrial plots, and distribution hubs in JAFZA, Al Quoz, and Dubai South.',
  },
  {
    icon: Landmark,
    title: 'Commercial Yield & Sale-Leaseback',
    detail:
      'Institutional underwriting for 7.5–10% net commercial yields with corporate covenant verification and RERA Ejari registration.',
  },
] as const;

export default function CommercialPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Commercial &amp; Corporate Real Estate
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mt-2">
            Dubai Commercial Assets, Offices &amp; Industrial Advisory
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
            Dedicated commercial brokerage for corporate occupiers, institutional investors, and retail brands expanding across Dubai&apos;s prime business districts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {COMMERCIAL_SECTORS.map((sector) => {
            const Icon = sector.icon;
            return (
              <div
                key={sector.title}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E31E24]/10 border border-[#E31E24]/25 flex items-center justify-center text-[#E31E24] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                  {sector.title}
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                  {sector.detail}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#E31E24]">
              Commercial Mandate Desk
            </p>
            <p className="text-sm text-zinc-300 mt-1">
              Share your sq.ft, power-load, or target yield requirements for a curated shortlist.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#E31E24] hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 shrink-0 transition"
          >
            Request Commercial Shortlist
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
