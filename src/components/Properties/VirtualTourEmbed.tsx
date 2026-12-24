import { Box } from 'lucide-react';
import { isValidVirtualTourUrl } from '@/lib/tourEmbedValidator';

interface VirtualTourEmbedProps {
  url?: string;
  title: string;
}

export function VirtualTourEmbed({ url, title }: VirtualTourEmbedProps) {
  if (!url || !isValidVirtualTourUrl(url)) {
    return null;
  }

  return (
    <section
      aria-label="3D Virtual Tour"
      className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 overflow-hidden shadow-sm"
    >
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          <Box className="w-4 h-4 text-[#E31E24]" />
          <span>3D Interactive Virtual Tour</span>
        </div>
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          360° Walkthrough
        </span>
      </div>
      <div className="relative w-full aspect-video bg-zinc-950">
        <iframe
          src={url}
          title={`${title} — 3D Virtual Tour`}
          className="absolute inset-0 w-full h-full border-0"
          allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </section>
  );
}
