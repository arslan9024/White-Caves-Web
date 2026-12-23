import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { buildInternalPortalUrl, DEFAULT_INTERNAL_PORTAL_PATH } from '@/lib/portalRedirect.fp';

export const instant = false;

interface GoInternalPageProps {
  readonly searchParams?: Promise<{ readonly to?: string }>;
}

async function GoInternalRedirect({ searchParams }: GoInternalPageProps) {
  const params = searchParams ? await searchParams : undefined;
  const targetPath = params?.to || DEFAULT_INTERNAL_PORTAL_PATH;
  const targetUrl = buildInternalPortalUrl(targetPath);

  if (targetUrl.startsWith('http')) {
    redirect(targetUrl);
  }

  return (
    <main className="mx-auto max-w-xl px-6 py-16 text-center">
      <h1 className="text-2xl font-semibold">Internal Portal Redirect</h1>
      <p className="mt-3 text-sm text-slate-600">
        Configure <code>NEXT_PUBLIC_FRONTEND_URL</code> to redirect directly to{' '}
        <code>{targetPath}</code>.
      </p>
    </main>
  );
}

export default function GoInternalPage({ searchParams }: GoInternalPageProps) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-xl px-6 py-16 text-center text-sm text-slate-500">Redirecting...</main>}>
      <GoInternalRedirect searchParams={searchParams} />
    </Suspense>
  );
}
