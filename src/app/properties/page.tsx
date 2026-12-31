import { Suspense } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppConciergePill } from '@/components/Concierge';
import { QuickSearchModal } from '@/components/QuickSearch';
import { PropertyDirectory } from '@/components/Directory/PropertyDirectory';
import { fetchVerifiedInventory } from '@/lib/inventoryApi';

export const instant = false;

export const metadata = {
  title: 'Luxury Properties for Sale & Rent in Dubai | White Caves',
  description: 'Explore the complete verified collection of ultra-prime villas, waterfront penthouses, and branded residences across Dubai.',
};

interface PropertiesSearchParams {
  areaId?: string;
  purpose?: string;
  usage?: string;
  construction?: string;
  market?: string;
}

async function PropertyDirectoryLoader({
  searchParams,
}: {
  searchParams?: Promise<PropertiesSearchParams>;
}) {
  const resolvedParams = searchParams ? await searchParams : undefined;
  const areaId = resolvedParams?.areaId;
  const verifiedProperties = await fetchVerifiedInventory(areaId ? { areaId } : undefined);
  const activeAxes = [
    resolvedParams?.purpose ? `Purpose: ${resolvedParams.purpose}` : null,
    resolvedParams?.usage ? `Usage: ${resolvedParams.usage}` : null,
    resolvedParams?.construction ? `Construction: ${resolvedParams.construction}` : null,
    resolvedParams?.market ? `Market: ${resolvedParams.market}` : null,
  ].filter(Boolean);

  return (
    <>
      {activeAxes.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-6 flex flex-wrap gap-2">
          {activeAxes.map((label) => (
            <span
              key={label}
              className="px-3 py-1 rounded-full bg-[#E31E24]/10 text-[#E31E24] text-xs font-bold uppercase tracking-wider"
            >
              {label}
            </span>
          ))}
        </div>
      )}
      <PropertyDirectory initialProperties={verifiedProperties} initialAreaId={areaId} />
    </>
  );
}

export default function PropertiesPage({
  searchParams,
}: {
  searchParams?: Promise<PropertiesSearchParams>;
}) {
  return (
    <div className="relative min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white selection:bg-[#E31E24] selection:text-zinc-900 dark:text-white">
      <Navbar />

      <main className="flex-1">
        {/* Page Header */}
        <header className="pt-20 pb-12 px-6 lg:px-12 bg-gradient-to-b from-zinc-900/60 to-transparent border-b border-zinc-200/80 dark:border-zinc-800/80 text-center">
          <div className="max-w-4xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-[#E31E24] font-semibold">
              Sovereign Real Estate Portfolio
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight mt-2">
              Dubai Ultra-Prime Inventory
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-3 max-w-2xl mx-auto">
              Validated secondary market acquisitions, resale trophy assets, and pre-allocated master villas under official RERA brokerage standards.
            </p>
          </div>
        </header>

        {/* Dynamic Directory with Suspense for Next.js 16 Partial Prerendering */}
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 text-center text-xs font-mono text-zinc-500">
              Loading verified Dubai inventory...
            </div>
          }
        >
          <PropertyDirectoryLoader searchParams={searchParams} />
        </Suspense>
      </main>

      <Footer />
      <WhatsAppConciergePill />
      <QuickSearchModal />
    </div>
  );
}
