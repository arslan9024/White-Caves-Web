import Link from 'next/link';
import { Home, Building2, KeyRound, Phone } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-zinc-950 px-4 py-16">
      <div className="max-w-lg w-full text-center space-y-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#EF4444]">
          404 — Page Not Found
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white font-outfit">
          This property or page has moved
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
          Explore our curated Dubai luxury listings, rentals, or speak directly with a White Caves advisor.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <Link
            href="/"
            className="flex flex-col items-center gap-2 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-[#EF4444] transition-colors text-sm font-medium text-zinc-900 dark:text-zinc-100"
          >
            <Home className="w-5 h-5 text-[#EF4444]" />
            Home
          </Link>
          <Link
            href="/properties"
            className="flex flex-col items-center gap-2 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-[#EF4444] transition-colors text-sm font-medium text-zinc-900 dark:text-zinc-100"
          >
            <Building2 className="w-5 h-5 text-[#EF4444]" />
            Buy
          </Link>
          <Link
            href="/rent"
            className="flex flex-col items-center gap-2 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-[#EF4444] transition-colors text-sm font-medium text-zinc-900 dark:text-zinc-100"
          >
            <KeyRound className="w-5 h-5 text-[#EF4444]" />
            Rent
          </Link>
          <Link
            href="/contact"
            className="flex flex-col items-center gap-2 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-[#EF4444] transition-colors text-sm font-medium text-zinc-900 dark:text-zinc-100"
          >
            <Phone className="w-5 h-5 text-[#EF4444]" />
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
