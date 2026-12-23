'use client';

import { useState } from 'react';
import { CheckSquare, Compass, Square } from 'lucide-react';

const RELOCATION_STEPS = [
  {
    id: 'ejari',
    title: 'Ejari & Title Deed Registration',
    detail: 'Mandatory DLD tenancy or ownership registration for utility activation.',
  },
  {
    id: 'dewa',
    title: 'DEWA Electricity & Water Activation',
    detail: 'Online activation via UAE Pass with refundable security deposit.',
  },
  {
    id: 'chiller',
    title: 'District Cooling (Empower / Emicool)',
    detail: 'Set up district cooling account for Downtown, Marina, or DAMAC communities.',
  },
  {
    id: 'telecom',
    title: 'Etisalat / du Fiber & Mobile',
    detail: 'High-speed home fiber installation scheduled prior to move-in.',
  },
  {
    id: 'banking',
    title: 'UAE Bank Account & Emirates ID',
    detail: 'Biometrics, medical fitness, and private banking introductions.',
  },
  {
    id: 'schools',
    title: 'KHDA School Admissions & Salik',
    detail: 'School placement support and Salik / Nol mobility setup.',
  },
] as const;

export const RelocationConciergeChecklist = () => {
  const [completed, setCompleted] = useState<string[]>(['ejari']);

  const toggleStep = (id: string) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20">
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-6 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              <Compass className="w-3.5 h-3.5" />
              Dubai Relocation Concierge
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-white mt-1">
              Post-Acquisition &amp; Move-In Checklist
            </h2>
          </div>
          <span className="text-xs font-bold font-mono text-[#E31E24]">
            {completed.length} / {RELOCATION_STEPS.length} Completed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {RELOCATION_STEPS.map((step) => {
            const isDone = completed.includes(step.id);
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => toggleStep(step.id)}
                className={`text-left rounded-2xl border p-5 transition cursor-pointer flex items-start gap-3 ${
                  isDone
                    ? 'border-emerald-300 dark:border-emerald-800/70 bg-emerald-50/60 dark:bg-emerald-950/20'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-[#E31E24]/60'
                }`}
              >
                {isDone ? (
                  <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
