import React, { Suspense } from 'react';
import Link from 'next/link';
import { buildLindaWhatsAppUrl, computePdcEjariBreakdown } from '@/utils/currencyConversion.fp';
import { Dh2LeadCaptureForm } from '@/components/seo/Dh2LeadCaptureForm';

interface PageProps {
  params: Promise<{ cluster: string; layout: string }>;
}

async function fetchLiveClusterRentAed(cluster: string): Promise<number> {
  try {
    const serverBase = process.env.INTERNAL_API_URL ?? 'http://127.0.0.1:5000';
    const res = await fetch(
      `${serverBase}/api/public/properties?community=DAMAC_HILLS_2&cluster=${encodeURIComponent(cluster)}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return 95000;
    const rows = (await res.json()) as ReadonlyArray<{ annualRentOrPriceAed?: number }>;
    const firstRent = rows.find(r => typeof r.annualRentOrPriceAed === 'number' && r.annualRentOrPriceAed > 0)?.annualRentOrPriceAed;
    return firstRent ?? 95000;
  } catch {
    return 95000;
  }
}

async function Dh2ClusterLayoutContent({ params }: PageProps) {
  const { cluster, layout } = await params;
  const cleanCluster = decodeURIComponent(cluster).replace(/-/g, ' ');
  const cleanLayout = decodeURIComponent(layout).replace(/-/g, ' ');
  const sampleRentAed = await fetchLiveClusterRentAed(cluster);
  const breakdown = computePdcEjariBreakdown(sampleRentAed, 4, false);
  const waUrl = buildLindaWhatsAppUrl({
    cluster: cleanCluster,
    layout: cleanLayout,
    annualRentAed: sampleRentAed,
  });

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <p className="text-xs font-semibold uppercase tracking-widest text-red-600">
        DAMAC Hills 2 • RERA ORN 44483
      </p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">
        {cleanLayout} in {cleanCluster}
      </h1>
      <p className="mt-3 text-slate-600">
        Verified leasing inventory in {cleanCluster}, DAMAC Hills 2. Statutory AED {sampleRentAed.toLocaleString('en-US')}/yr
        ({breakdown.chequesCount} cheques • AED {breakdown.perChequeAed.toLocaleString('en-US')}/cheque).
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
        >
          WhatsApp Linda for Viewing
        </a>
        <Link
          href="/rent"
          className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          Browse Similar Units
        </Link>
      </div>

      <Dh2LeadCaptureForm cluster={cleanCluster} layout={cleanLayout} />
    </main>
  );
}

export default function Dh2ClusterLayoutPage({ params }: PageProps) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-5xl px-6 py-12 text-slate-500">Loading layout...</main>}>
      <Dh2ClusterLayoutContent params={params} />
    </Suspense>
  );
}
