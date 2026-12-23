import Link from 'next/link';
import { ArrowRight, Building2, Search, ShieldCheck } from 'lucide-react';
import type { PublicRentalDto } from '@/lib/inventoryApi';

interface RentalsSpotlightProps {
  rentals: PublicRentalDto[];
}

export const RentalsSpotlight = ({ rentals }: RentalsSpotlightProps) => {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 border-b border-zinc-200 dark:border-zinc-800">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Live Residential Leasing Pipeline • DLD &amp; Ejari Verified
          </span>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight mt-1.5 text-zinc-900 dark:text-white">
            Search Available Dubai Rentals
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-2xl">
            Curated, move-in-ready villas, townhouses, and residences with transparent cheque terms and instant viewing scheduling.
          </p>
        </div>
        <Link
          href="/rent"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E31E24] hover:text-red-700 dark:hover:text-red-400 transition"
        >
          View All {rentals.length} Available Rentals
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <form
        method="GET"
        action="/rent"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800 shadow-sm mb-10"
      >
        <input
          type="text"
          name="community"
          placeholder="Community (e.g. DAMAC Hills 2)"
          className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E31E24]/30 focus:border-[#E31E24] transition"
        />
        <input
          type="number"
          name="maxRent"
          placeholder="Max Annual Budget (AED)"
          className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E31E24]/30 focus:border-[#E31E24] transition"
        />
        <select
          name="bedrooms"
          className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E31E24]/30 focus:border-[#E31E24] transition"
        >
          <option value="">Any Bedrooms</option>
          <option value="1">1 Bedroom</option>
          <option value="2">2 Bedrooms</option>
          <option value="3">3 Bedrooms</option>
          <option value="4">4 Bedrooms</option>
        </select>
        <select
          name="cheques"
          className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E31E24]/30 focus:border-[#E31E24] transition"
        >
          <option value="">Flexible Cheques</option>
          <option value="1">1 Cheque</option>
          <option value="2">2 Cheques</option>
          <option value="4">4 Cheques</option>
          <option value="6">6 Cheques</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E31E24] hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider py-2.5 px-4 shadow-md shadow-red-500/20 transition cursor-pointer"
        >
          <Search className="w-3.5 h-3.5" />
          Search Rentals
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rentals.slice(0, 3).map((rental) => (
          <Link
            key={rental.slug}
            href={`/rent/${rental.slug}`}
            className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 hover:border-[#E31E24] hover:shadow-xl hover:shadow-zinc-900/5 dark:hover:shadow-black/30 hover:-translate-y-0.5 transition-all duration-200 bg-white dark:bg-zinc-900/60 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold mb-3">
                <span className="inline-flex items-center gap-1 text-[#E31E24] uppercase tracking-wider">
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                  {rental.subCommunity} • {rental.community}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200/80 dark:border-emerald-800/60 shrink-0">
                  {rental.chequesCount} Cheques
                </span>
              </div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-[#E31E24] transition leading-snug">
                {rental.title}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5">
                {rental.bedrooms} BR • {rental.bathrooms} Bath • {rental.areaSqFt.toLocaleString()} sq.ft
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              <span className="text-lg font-black font-mono text-[#E31E24]">
                AED {rental.annualRentAed.toLocaleString()}/yr
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-zinc-600 dark:text-zinc-300 group-hover:text-[#E31E24] transition">
                Request Viewing
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
