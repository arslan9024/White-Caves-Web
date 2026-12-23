'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Award, X } from 'lucide-react';

export const ScrollLeadCaptureBanner = () => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (dismissed) return;
      if (window.scrollY > 900) {
        setVisible(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [dismissed]);

  if (!visible || dismissed) return null;

  return (
    <aside
      aria-label="Private Client Advisory Offer"
      className="fixed bottom-5 left-5 z-40 max-w-sm rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md p-4 shadow-2xl"
    >
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss advisory banner"
        className="absolute top-3 right-3 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex items-start gap-3 pr-5">
        <div className="w-9 h-9 rounded-xl bg-[#E31E24]/10 border border-[#E31E24]/25 flex items-center justify-center text-[#E31E24] shrink-0">
          <Award className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-zinc-900 dark:text-white">
            Qualify for the 10-Year UAE Golden Visa?
          </p>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
            Check your AED 2M+ property eligibility or book a private RERA advisor.
          </p>
          <div className="flex items-center gap-3 mt-2.5">
            <Link
              href="/golden-visa"
              className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#E31E24] hover:underline"
            >
              Check Eligibility
              <ArrowRight className="w-3 h-3" />
            </Link>
            <Link
              href="/contact"
              className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-300 hover:underline"
            >
              Book Call
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
};
