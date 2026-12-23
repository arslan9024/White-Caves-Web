import { BarChart3, TrendingUp } from 'lucide-react';

interface CommunityBenchmark {
  community: string;
  avgPricePerSqFtAed: number;
  yoyChangePct: number;
  grossYieldPct: number;
  transactions90d: number;
}

const DLD_COMMUNITY_BENCHMARKS: CommunityBenchmark[] = [
  {
    community: 'Palm Jumeirah',
    avgPricePerSqFtAed: 4_280,
    yoyChangePct: 14.2,
    grossYieldPct: 5.8,
    transactions90d: 412,
  },
  {
    community: 'Downtown Dubai',
    avgPricePerSqFtAed: 3_190,
    yoyChangePct: 11.6,
    grossYieldPct: 6.4,
    transactions90d: 895,
  },
  {
    community: 'Dubai Marina',
    avgPricePerSqFtAed: 2_140,
    yoyChangePct: 9.8,
    grossYieldPct: 7.2,
    transactions90d: 1_140,
  },
  {
    community: 'Tilal Al Ghaf',
    avgPricePerSqFtAed: 1_890,
    yoyChangePct: 16.5,
    grossYieldPct: 6.7,
    transactions90d: 268,
  },
  {
    community: 'DAMAC Hills 2',
    avgPricePerSqFtAed: 920,
    yoyChangePct: 12.4,
    grossYieldPct: 8.1,
    transactions90d: 734,
  },
];

export const CommunityPriceBenchmarks = () => {
  const maxPsf = Math.max(...DLD_COMMUNITY_BENCHMARKS.map((b) => b.avgPricePerSqFtAed));

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 py-14 border-b border-zinc-200 dark:border-zinc-800">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
            <BarChart3 className="w-3.5 h-3.5" />
            DLD-Verified Market Intelligence
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-white mt-1">
            Dubai Community Price/Sq.Ft &amp; Yield Benchmarks
          </h2>
        </div>
        <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
          Rolling 90-Day DLD Registry Snapshot
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {DLD_COMMUNITY_BENCHMARKS.map((item) => {
          const barWidthPct = Math.round((item.avgPricePerSqFtAed / maxPsf) * 100);
          return (
            <div
              key={item.community}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white truncate">
                    {item.community}
                  </h3>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                    <TrendingUp className="w-3 h-3" />+{item.yoyChangePct}%
                  </span>
                </div>
                <p className="text-xl font-black font-mono text-[#E31E24]">
                  AED {item.avgPricePerSqFtAed.toLocaleString()}
                  <span className="text-[11px] font-sans font-semibold text-zinc-400"> /sq.ft</span>
                </p>
                <div className="w-full h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 mt-3 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#E31E24]"
                    style={{ width: `${barWidthPct}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                <span>Yield: <strong className="text-zinc-800 dark:text-zinc-200">{item.grossYieldPct}%</strong></span>
                <span>{item.transactions90d} txns</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
