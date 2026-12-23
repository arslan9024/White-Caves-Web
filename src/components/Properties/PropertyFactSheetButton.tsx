'use client';

import { useState } from 'react';
import { Check, FileDown, Share2 } from 'lucide-react';

export const PropertyFactSheetButton = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 print:hidden">
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 hover:border-[#E31E24] hover:text-[#E31E24] transition cursor-pointer"
      >
        <FileDown className="w-4 h-4" />
        Download / Print Fact Sheet
      </button>

      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 hover:border-[#E31E24] hover:text-[#E31E24] transition cursor-pointer"
      >
        {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
        {copied ? 'Link Copied' : 'Share Dossier'}
      </button>
    </div>
  );
};
