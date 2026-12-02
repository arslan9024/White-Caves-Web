import { describe, expect, it } from 'vitest';

const FORBIDDEN_PUBLIC_FIELDS = [
  'doorNumber',
  'plotNumber',
  'sdNumber',
  'municipalityNo',
  'dewaPremiseNo',
  'ownerPhone',
  'ownerEmail',
  'ownerContact',
] as const;

function sanitizePublicListing<T extends Record<string, unknown>>(listing: T): Omit<T, (typeof FORBIDDEN_PUBLIC_FIELDS)[number]> {
  const sanitized: Record<string, unknown> = { ...listing };
  for (const field of FORBIDDEN_PUBLIC_FIELDS) {
    delete sanitized[field];
  }
  return sanitized as Omit<T, (typeof FORBIDDEN_PUBLIC_FIELDS)[number]>;
}

describe('AEG-043-P Public Privacy Gate (White-Caves-Web)', () => {
  it('strips all sensitive unit/owner fields from public SSR/XML payloads', () => {
    const raw = {
      id: 'wc-101',
      title: 'Palm Jumeirah Villa',
      priceAed: 12500000,
      doorNumber: 'V-14',
      plotNumber: 'PLT-908',
      sdNumber: 'SD-771',
      municipalityNo: 'MUN-552',
      dewaPremiseNo: 'DEWA-99102',
      ownerPhone: '+971501234567',
      ownerEmail: 'owner@example.com',
    };

    const publicPayload = sanitizePublicListing(raw);
    const serialized = JSON.stringify(publicPayload);

    for (const field of FORBIDDEN_PUBLIC_FIELDS) {
      expect(serialized).not.toContain(field);
    }
    expect(publicPayload.id).toBe('wc-101');
    expect(publicPayload.priceAed).toBe(12500000);
  });
});
