'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DEFAULT_INTERNAL_PORTAL_PATH } from '@/lib/portalRedirect.fp';
import {
  buildAuthTeaserRedirect,
  MASKED_TEASER_PLACEHOLDER,
  TEASER_ROLE_OPTIONS,
  type TeaserRoleIntent,
} from '@/lib/buildAuthTeaserRedirect.fp';

export interface MaskedInternalGateProps {
  readonly title: string;
  readonly maskedSummary?: string;
  readonly propertyId?: string;
  readonly targetPath?: string;
}

/**
 * Renders masked INTERNAL content on White-Caves-Web and prompts the user
 * to select their role intent and log in to their White-Caves-Frontend subdomain dashboard.
 */
export function MaskedInternalGate({
  title,
  maskedSummary = MASKED_TEASER_PLACEHOLDER,
  propertyId = 'general',
  targetPath = DEFAULT_INTERNAL_PORTAL_PATH,
}: MaskedInternalGateProps) {
  const [intent, setIntent] = useState<TeaserRoleIntent>('buyer');
  const loginHref = buildAuthTeaserRedirect({
    intent,
    propertyId,
    returnPath: targetPath,
    isDev: process.env.NODE_ENV !== 'production',
  });

  return (
    <section
      aria-label={title}
      className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-slate-900"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-700">
          INTERNAL · MASKED
        </span>
      </div>
      <p className="mt-2 select-none text-sm text-slate-600 blur-[2px]">
        {maskedSummary}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label htmlFor="teaser-role-intent" className="text-xs font-medium text-slate-700">
          I am signing in as:
        </label>
        <select
          id="teaser-role-intent"
          value={intent}
          onChange={(e) => setIntent(e.target.value as TeaserRoleIntent)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
        >
          {TEASER_ROLE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Link
          href={loginHref}
          className="inline-flex items-center rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
        >
          Sign in to view your dashboard
        </Link>
      </div>
    </section>
  );
}
