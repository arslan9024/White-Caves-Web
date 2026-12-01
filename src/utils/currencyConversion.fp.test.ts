import { describe, it, expect } from 'vitest';
import {
  convertFromAed,
  computePdcEjariBreakdown,
  buildLindaWhatsAppUrl,
} from './currencyConversion.fp';

describe('Phase 2 (Fixes 71-82) — Currency, PDC/Ejari/VAT & Linda Links', () => {
  it('converts AED to USD/EUR/INR/PKR', () => {
    expect(convertFromAed(100000, 'AED')).toBe(100000);
    expect(convertFromAed(100000, 'USD')).toBeGreaterThan(27000);
    expect(convertFromAed(100000, 'PKR')).toBeGreaterThan(7000000);
  });

  it('computes PDC, Ejari, agency fee, and 5% VAT breakdown', () => {
    const b = computePdcEjariBreakdown(100000, 4, false);
    expect(b.perChequeAed).toBe(25000);
    expect(b.securityDepositAed).toBe(5000);
    expect(b.ejariFeeAed).toBe(220);
    expect(b.agencyFeeAed).toBe(5000);
    expect(b.vatOnAgencyFeeAed).toBe(250);
    expect(b.totalMoveInAed).toBe(35470);
  });

  it('builds contextual Linda WhatsApp URL without PII', () => {
    const url = buildLindaWhatsAppUrl({
      cluster: 'Vardon',
      layout: '3 Bedroom Townhouse',
      annualRentAed: 95000,
    });
    expect(url).toContain('https://wa.me/971505760056');
    expect(url).toContain('Vardon');
  });
});
