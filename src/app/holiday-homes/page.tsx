import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CalendarCheck2, KeyRound, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Dubai Holiday Homes & Short-Term Rental Management | White Caves',
  description:
    'DTCM-licensed short-term rental management in Palm Jumeirah, Downtown Dubai, and Dubai Marina. Dynamic pricing, guest concierge, and net yield reporting.',
};

const HOLIDAY_HOME_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'DTCM Licensing & Tourism Dirham',
    detail:
      'Full Department of Economy and Tourism (DET/DTCM) unit permitting, safety compliance, and monthly Tourism Dirham filings.',
  },
  {
    icon: TrendingUp,
    title: 'Dynamic Revenue Management',
    detail:
      'Algorithmic nightly pricing across Airbnb, Booking.com, and direct corporate stays to maximize occupancy and net yield.',
  },
  {
    icon: KeyRound,
    title: '24/7 Guest Check-In & Concierge',
    detail:
      'In-person or smart-lock check-in, hotel-grade housekeeping, linen rotation, and preventative maintenance.',
  },
  {
    icon: CalendarCheck2,
    title: 'Transparent Owner Portal',
    detail:
      'Real-time booking calendar, monthly net payout statements, and zero hidden markups on maintenance.',
  },
] as const;

export default function HolidayHomesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
            <Sparkles className="w-3.5 h-3.5" />
            DTCM-Compliant Short-Term Rentals
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mt-2">
            White Caves Holiday Homes &amp; Yield Management
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
            Turnkey short-term rental management for luxury apartments and villas across Palm Jumeirah, Downtown Dubai, and Dubai Marina — engineered for 8–12% net annual yields.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {HOLIDAY_HOME_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E31E24]/10 border border-[#E31E24]/25 flex items-center justify-center text-[#E31E24] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                  {item.title}
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#E31E24]">
              Free Short-Term Yield Projection
            </p>
            <p className="text-sm text-zinc-300 mt-1">
              Compare your unit&apos;s projected short-term net income vs. annual Ejari leasing.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#E31E24] hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 shrink-0 transition"
          >
            Request Yield Audit
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
