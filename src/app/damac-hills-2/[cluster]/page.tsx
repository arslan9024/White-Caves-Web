// White-Caves-Web/src/app/damac-hills-2/[cluster]/page.tsx (< 350 lines | AEG-042 & AEG-043-P)
import React, { Suspense } from 'react';

export interface PublicPropertyProjection {
  readonly propertyId: string;
  readonly community: string;
  readonly cluster: string;
  readonly bedrooms: number;
  readonly annualRentOrPriceAed: number;
  readonly listingStatus: 'AVAILABLE' | 'RESERVED' | 'LEASED' | 'SOLD';
}

const FORBIDDEN_PII_KEYS = [
  'doorNumber',
  'plotNumber',
  'sdNumber',
  'municipalityNo',
  'dewaPremiseNo',
  'landlordName',
  'landlordPhone',
] as const;

function assertZeroPrivateFields(
  items: readonly Record<string, unknown>[]
): readonly PublicPropertyProjection[] {
  for (const item of items) {
    for (const key of FORBIDDEN_PII_KEYS) {
      if (key in item && item[key] !== undefined) {
        throw new Error(`AEG_043_P_SSR_ABORT:LEAKED_FIELD_${key}`);
      }
    }
  }
  return items as unknown as readonly PublicPropertyProjection[];
}

async function fetchClusterListings(cluster: string): Promise<readonly PublicPropertyProjection[]> {
  const serverBase = process.env.INTERNAL_API_URL ?? 'http://127.0.0.1:5000';
  const res = await fetch(
    `${serverBase}/api/public/properties?community=DAMAC_HILLS_2&cluster=${encodeURIComponent(cluster)}`,
    { next: { revalidate: 60 } }
  );
  if (!res.ok) return [];
  const raw = (await res.json()) as readonly Record<string, unknown>[];
  return assertZeroPrivateFields(raw);
}

async function ClusterContent({ params }: { params: Promise<{ cluster: string }> }) {
  const { cluster } = await params;
  const listings = await fetchClusterListings(cluster);

  return (
    <main className="mx-auto max-w-6xl space-y-8 bg-white px-6 py-12 text-slate-900">
      <header className="border-b border-slate-200 pb-6">
        <span className="rounded bg-[#E31E24] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          DAMAC Hills 2 · Dubai
        </span>
        <h1 className="mt-3 text-3xl font-extrabold capitalize text-[#0F172A]">
          {decodeURIComponent(cluster)} Cluster — Leasing &amp; Sales
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Verified DLD/RERA residential inventory · Instant viewing booking &amp; WhatsApp Linda concierge.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map((item) => (
          <article key={item.propertyId} className="rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>{item.bedrooms === 0 ? 'Studio' : `${item.bedrooms} Bedroom`}</span>
              <span className="text-emerald-700">{item.listingStatus}</span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-[#0F172A]">{item.cluster} Residence</h2>
            <p className="mt-1 text-xl font-extrabold text-[#E31E24]">
              AED {item.annualRentOrPriceAed.toLocaleString('en-US')}
            </p>
            <div className="mt-4 flex gap-2">
              <a
                href={`/book-viewing?propertyId=${encodeURIComponent(item.propertyId)}`}
                className="flex-1 rounded-lg bg-[#0F172A] px-3 py-2 text-center text-xs font-semibold text-white"
              >
                Book Viewing
              </a>
              <a
                href={`/properties/${encodeURIComponent(item.propertyId)}`}
                className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700"
              >
                Details
              </a>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default function DamacHills2ClusterPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-6xl px-6 py-12 text-slate-500">Loading cluster listings...</main>}>
      <ClusterContent params={params} />
    </Suspense>
  );
}
