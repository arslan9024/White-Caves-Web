// White-Caves-Web/src/app/damac-hills-2/[cluster]/page.tsx (< 350 lines | AEG-043-P)
import React from 'react';

export interface ClusterPageProps {
  params: { cluster: string };
}

export default function DamacHills2ClusterPage({ params }: ClusterPageProps) {
  const clusterName = decodeURIComponent(params.cluster || 'Vardon');
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-900">
        DAMAC Hills 2 — {clusterName}
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Public listing index. All private owner and unit identifiers are redacted per AEG-043-P.
      </p>
    </main>
  );
}
