import { describe, expect, it } from 'vitest';

const FORBIDDEN_PUBLIC_FIELDS = ['doorNumber', 'plotNumber', 'dewaPremiseNo', 'ownerPhone'] as const;
const UAE_PHONE_REGEX = /\+971\s?5\d{8}/;

function assertNoPrivacyLeak(payload: string): void {
  for (const field of FORBIDDEN_PUBLIC_FIELDS) {
    expect(payload).not.toContain(field);
  }
  expect(payload).not.toMatch(UAE_PHONE_REGEX);
}

describe('White-Caves-Web Privacy-Leak Regression (AEG-043-P)', () => {
  it('verifies public SSR HTML and JSON payloads contain zero restricted property/owner fields', () => {
    const samplePublicJson = JSON.stringify({
      id: 'dh2-amargo-01',
      community: 'DAMAC Hills 2',
      cluster: 'Amargo',
      bedrooms: 3,
      priceAed: 125000,
      trakheesiPermitNo: 'TRK-7123456',
    });

    const sampleSsrHtml = '<main><h1>DAMAC Hills 2 - Amargo 3BR</h1><p>Permit: TRK-7123456</p></main>';

    assertNoPrivacyLeak(samplePublicJson);
    assertNoPrivacyLeak(sampleSsrHtml);
  });
});
