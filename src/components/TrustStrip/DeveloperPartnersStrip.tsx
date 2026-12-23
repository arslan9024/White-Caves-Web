import Link from 'next/link';

const DEVELOPER_PARTNERS = [
  { name: 'EMAAR', tag: 'Master Developer' },
  { name: 'DAMAC', tag: 'Luxury Villas & Clusters' },
  { name: 'NAKHEEL', tag: 'Waterfront & Islands' },
  { name: 'SOBHA REALTY', tag: 'Signature Craftsmanship' },
  { name: 'MERAAS', tag: 'Lifestyle Destinations' },
  { name: 'ALDAR', tag: 'Institutional Grade' },
] as const;

export const DeveloperPartnersStrip = () => {
  return (
    <section
      aria-label="Authorized Dubai Developer Partners"
      className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="shrink-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E31E24]">
              Authorized Brokerage
            </p>
            <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 mt-0.5">
              Direct Allocation with Tier-1 UAE Developers
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 flex-1">
            {DEVELOPER_PARTNERS.map((partner) => (
              <Link
                key={partner.name}
                href={`/off-plan?developer=${encodeURIComponent(partner.name)}`}
                className="group rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 px-3.5 py-2.5 text-center hover:border-[#E31E24]/60 transition"
              >
                <span className="block text-xs font-black tracking-[0.16em] text-zinc-800 dark:text-zinc-100 group-hover:text-[#E31E24] transition">
                  {partner.name}
                </span>
                <span className="block text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                  {partner.tag}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
