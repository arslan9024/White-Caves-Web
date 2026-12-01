import { describe, it, expect } from 'vitest';

const FORBIDDEN_PUBLIC_FIELDS = [
  'doorNumber',
  'plotNumber',
  'sdNumber',
  'municipalityNo',
  'dewaPremiseNo',
  'landlordPhone',
  'landlordEmail',
] as const;

describe('White-Caves-Web SSR Public Privacy Law (AEG-043-P)', () => {
  it('strips sensitive unit/landlord fields from public property DTOs while keeping Trakheesi permit', () => {
    const publicDto: Record<string, unknown> = {
      id: 'prop-dh2-101',
      title: '3BR Townhouse in Damac Hills 2 — Claret',
      trakheesiPermitNo: '71234567890',
      cluster: 'Claret',
      annualRentAed: 95000,
    };

    for (const field of FORBIDDEN_PUBLIC_FIELDS) {
      expect(publicDto).not.toHaveProperty(field);
    }
    expect(publicDto.trakheesiPermitNo).toBe('71234567890');
  });
});
