import { Navbar } from '@/components/Navbar';
import { InternalPortalLink } from '@/components/InternalPortalLink';
import { Footer } from '@/components/Footer';
import { WhatsAppConciergePill } from '@/components/Concierge';
import { QuickSearchModal } from '@/components/QuickSearch';
import { OffPlanShowcase } from '@/components/OffPlan/OffPlanShowcase';
import { OffPlanPaymentVisualizer } from '@/components/OffPlan/OffPlanPaymentVisualizer';
import { OFF_PLAN_PROJECTS } from '@/data/offplan.data';

export const metadata = {
  title: 'Dubai Off-Plan Projects & Master Launches | White Caves',
  description: 'Direct developer allocations from Emaar, Nakheel, DAMAC, and Sobha with privileged staged payment plans and pre-launch pricing.',
};

export default function OffPlanPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white selection:bg-[#E31E24] selection:text-zinc-900 dark:text-white">
      <Navbar />

      <main className="flex-1">
        {/* Page Header */}
        <header className="pt-20 pb-12 px-6 lg:px-12 bg-gradient-to-b from-zinc-900/60 to-transparent border-b border-zinc-200/80 dark:border-zinc-800/80 text-center">
          <div className="max-w-4xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-[#E31E24] font-semibold">
              Strategic Developer Allocations
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight mt-2">
              Dubai Off-Plan Master Launches
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-3 max-w-2xl mx-auto">
              Privileged pre-launch access, developer direct payment structures, and high-capital-growth master developments across the UAE.
            </p>
          </div>
        </header>

        {/* Off Plan Grid */}
        <OffPlanShowcase projects={OFF_PLAN_PROJECTS} />
        <OffPlanPaymentVisualizer />
        <div className="mx-auto max-w-7xl px-6 pb-12 text-center">
          <InternalPortalLink targetPath="/sales" label="Internal Sales & Off-Plan Portal" />
        </div>
      </main>

      <Footer />
      <WhatsAppConciergePill />
      <QuickSearchModal />
    </div>
  );
}
