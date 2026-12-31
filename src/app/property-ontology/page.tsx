import Link from 'next/link';
import { ArrowUpRight, Layers } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ONTOLOGY_COMBINATION_CASES } from '@/data/propertyOntology.data';

export const metadata = {
  title: 'Property & Sales Ontology | White Caves Real Estate LLC',
  description:
    'Clear 4-axis Dubai real estate classification: Transaction Purpose (Rent/Sale), Property Usage (Residential/Commercial), Construction Status (Off-Plan/Ready), and Sale Market Type (Primary/Secondary).',
};

export default function PropertyOntologyPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white">
      <Navbar />

      <main className="flex-1 px-6 lg:px-12 py-20 max-w-7xl mx-auto w-full">
        <header className="max-w-3xl mb-14">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#E31E24] font-bold">
            <Layers size={14} /> 4-Axis Property &amp; Sales Ontology
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-3">
            Zero-Overlap Property Classification
          </h1>
          <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mt-4 leading-relaxed">
            Every property in White Caves is classified along four independent axes:
            Transaction Purpose (RENT / SALE), Property Usage (RESIDENTIAL / COMMERCIAL),
            Construction Status (OFF_PLAN / READY), and Sale Market Type (PRIMARY / SECONDARY).
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ONTOLOGY_COMBINATION_CASES.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex flex-col justify-between p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 hover:border-[#E31E24]/60 transition-all"
            >
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3 text-[10px] font-bold uppercase tracking-wider">
                  <span className="px-2 py-0.5 rounded bg-[#E31E24]/10 text-[#E31E24]">
                    {item.purpose}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800">
                    {item.usageCategory}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800">
                    {item.constructionStatus}
                  </span>
                  {item.saleMarketType && (
                    <span className="px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800">
                      {item.saleMarketType}
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-extrabold group-hover:text-[#E31E24] transition-colors">
                  {item.title}
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-2 leading-relaxed">
                  {item.summary}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                <span>{item.governanceNote}</span>
                <ArrowUpRight size={14} className="shrink-0 ml-2 group-hover:text-[#E31E24]" />
              </div>
            </Link>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}
