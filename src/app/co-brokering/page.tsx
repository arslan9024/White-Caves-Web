import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, FileSignature, Handshake, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'RERA Co-Brokering & Form I Partner Portal | White Caves Real Estate',
  description:
    'Partner with White Caves Real Estate LLC on DLD-verified inventory. Transparent 50/50 RERA Form I co-brokering, protected client registration, and fast commission settlement.',
};

const CO_BROKERING_TERMS = [
  'Mandatory RERA BRN & Trakheesi verification for all partner agents',
  'Digital DLD Form I (Agent-to-Agent Agreement) executed prior to viewing',
  'Standard 50/50 commission split on verified secondary & leasing transactions',
  'Protected buyer/tenant registration valid for 90 days in White Caves CRM',
  'Automated VAT invoice & bank transfer settlement within 72 hours of DLD transfer',
] as const;

export default function CoBrokeringPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
            <Handshake className="w-3.5 h-3.5" />
            RERA Partner Network
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mt-2">
            Co-Brokering &amp; DLD Form I Partner Desk
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
            Collaborate with White Caves on exclusive Dubai residential, off-plan, and commercial mandates under strict RERA Form I governance.
          </p>
        </div>

        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-6 sm:p-8 mb-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E31E24] mb-4">
            <FileSignature className="w-4 h-4" />
            Standard Form I Governance
          </div>
          <ul className="space-y-3">
            {CO_BROKERING_TERMS.map((term) => (
              <li key={term} className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#E31E24] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold">Register a Client or Request Form I</p>
              <p className="text-xs text-zinc-400 mt-0.5">
                Include your RERA BRN and agency ORN for same-day Form I issuance.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#E31E24] hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 shrink-0 transition"
          >
            Submit Partner Request
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
