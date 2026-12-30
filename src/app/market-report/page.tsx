import type { Metadata } from 'next';
import Link from 'next/link';
import { MaskedInternalGate } from '@/components/MaskedInternalGate';
import { ArrowRight, BarChart3, BookOpen, FileText, TrendingUp } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'White Caves Dubai Luxury Real Estate Report 2026 | Market Intelligence',
  description:
    'Annual research report covering Palm Jumeirah, Downtown Dubai, Tilal Al Ghaf, and DAMAC Hills 2 price-per-sq.ft trends, rental yields, and 2027 outlook.',
};

const REPORT_CHAPTERS = [
  {
    chapter: '01',
    title: 'Ultra-Prime Waterfront & Villa Supply',
    summary:
      'Analysis of Palm Jumeirah, Jumeirah Bay, and Tilal Al Ghaf supply constraints and 14%+ YoY capital appreciation.',
  },
  {
    chapter: '02',
    title: 'Residential Leasing & Ejari Yield Compression',
    summary:
      'Community-by-community net yield benchmarks across 1–6 cheque structures and RERA Rental Index adjustments.',
  },
  {
    chapter: '03',
    title: 'Off-Plan Absorption & Escrow Velocity',
    summary:
      'Tracking Emaar, DAMAC, Nakheel, and Sobha master launches, post-handover payment trends, and 2027–2028 handover pipelines.',
  },
  {
    chapter: '04',
    title: 'Golden Visa & Cross-Border Capital Flows',
    summary:
      'How UK, GCC, APAC, and South Asian family offices are deploying AED 2M–50M+ into tax-free Dubai real estate.',
  },
] as const;

export default function MarketReportPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
            <BookOpen className="w-3.5 h-3.5" />
            Annual Research Publication
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mt-2">
            White Caves Dubai Luxury Real Estate Report
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
            Data-backed institutional research on Dubai Land Department transaction velocity, prime price-per-sq.ft benchmarks, and 2027 investment outlook.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {REPORT_CHAPTERS.map((item) => (
            <div
              key={item.chapter}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-6"
            >
              <div className="flex items-center justify-between text-xs font-bold text-[#E31E24] mb-2">
                <span>CHAPTER {item.chapter}</span>
                <TrendingUp className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                {item.title}
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <BarChart3 className="w-5 h-5 text-[#E31E24] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold">Download the Full 2026 Company &amp; Market Dossier</p>
              <p className="text-xs text-zinc-400 mt-0.5">
                Includes DLD community tables, developer allocation schedules, and advisory contacts.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/White-Caves-Company-Profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 hover:border-zinc-500 text-white font-bold text-xs uppercase tracking-wider px-4 py-3 transition"
            >
              <FileText className="w-4 h-4" />
              Company Profile PDF
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E31E24] hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 transition"
            >
              Request Full Report
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <MaskedInternalGate
          title="Internal DLD & Portfolio Yield Analytics"
          maskedSummary="Live transaction velocity, cap-rate benchmarks, and unit-level yield projections are restricted to authenticated White Caves portal members."
          targetPath="/dashboard"
        />
      </main>
      <Footer />
    </div>
  );
}
