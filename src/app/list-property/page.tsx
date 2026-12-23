import React from 'react';
import Link from 'next/link';
import { LandlordValuationWizard } from '@/components/LandlordListing/LandlordValuationWizard';

export default function ListPropertyFunnelPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <p className="text-xs font-semibold uppercase tracking-widest text-red-600">
        Landlord Intake • White Caves Real Estate LLC
      </p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">List Your Dubai Property</h1>
      <p className="mt-3 text-slate-600">
        RERA-compliant Trakheesi permitting, verified tenant screening, and transparent 5% VAT fee statements.
      </p>
      <div className="mt-6 mb-10">
        <Link
          href="/list-your-property"
          className="inline-block rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
        >
          Start Landlord Onboarding
        </Link>
      </div>
      <LandlordValuationWizard />
    </main>
  );
}
