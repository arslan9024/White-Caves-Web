const MEDIA_OUTLETS = [
  { name: 'GULF NEWS', note: 'Dubai Prime Market' },
  { name: 'KHALEEJ TIMES', note: 'Property & Investment' },
  { name: 'ARABIAN BUSINESS', note: 'Luxury Real Estate' },
  { name: 'THE NATIONAL', note: 'UAE Housing Index' },
  { name: 'FORBES MIDDLE EAST', note: 'Brokerage Spotlight' },
] as const;

export const PressMentionsStrip = () => {
  return (
    <section
      aria-label="Press and Media Recognition"
      className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-7 flex flex-col sm:flex-row items-center justify-between gap-6">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-500 shrink-0">
          Market Commentary &amp; Recognition
        </span>
        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-8 gap-y-3">
          {MEDIA_OUTLETS.map((outlet) => (
            <div key={outlet.name} className="text-center sm:text-left">
              <span className="block text-xs font-black tracking-[0.18em] text-zinc-700 dark:text-zinc-300">
                {outlet.name}
              </span>
              <span className="block text-[10px] text-zinc-400 dark:text-zinc-500">
                {outlet.note}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
