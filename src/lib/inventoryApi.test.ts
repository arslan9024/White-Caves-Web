import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

vi.mock('@/types/property.types', () => ({}));
vi.mock('@/data/all-properties.data', () => ({
  ALL_PROPERTIES: [{ id: 'fallback-all-1', title: 'All Fallback', price: 1000000, currency: 'AED', location: 'Dubai', bedrooms: 2, bathrooms: 2, sqft: 1200, type: 'Apartment', status: 'Ready', featured: false, dldValidated: true, images: ['/img.jpg'] }],
}));
vi.mock('@/data/properties.data', () => ({
  FEATURED_PROPERTIES: [{ id: 'fallback-feat-1', title: 'Featured Fallback', price: 2000000, currency: 'AED', location: 'Dubai', bedrooms: 3, bathrooms: 3, sqft: 2000, type: 'Villa', status: 'Ready', featured: true, dldValidated: true, images: ['/img.jpg'] }],
}));
vi.mock('@/data/publicRentals.data', () => ({
  FALLBACK_WEB_RENTALS: [
    { id: 'r-2', slug: 'marina-2br', title: 'Marina 2BR', description: 'Sea view', community: 'Dubai Marina', subCommunity: 'Marina Gate', location: 'Dubai Marina', type: 'Apartment', annualRentAed: 180000, bedrooms: 2, chequesCount: 4, furnished: true },
    { id: 'r-1', slug: 'downtown-1br', title: 'Downtown 1BR', description: 'Burj view', community: 'Downtown Dubai', subCommunity: 'Boulevard', location: 'Downtown', type: 'Apartment', annualRentAed: 120000, bedrooms: 1, chequesCount: 2, furnished: false },
  ],
}));

import {
  mapServerPropertyToWebProperty,
  fetchDubaiAreas,
  fetchVerifiedInventory,
  fetchPublicRentals,
  fetchPublicRentalBySlug,
  captureWhatsAppLeadToLinda,
  FALLBACK_WEB_RENTALS,
} from './inventoryApi';
import { ALL_PROPERTIES } from '@/data/all-properties.data';
import { FEATURED_PROPERTIES } from '@/data/properties.data';

describe('inventoryApi', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe('mapServerPropertyToWebProperty', () => {
    it('maps server fields and status variants correctly', () => {
      const offPlan = mapServerPropertyToWebProperty({
        id: 'p-1',
        title: 'Marina Penthouse',
        price: 12000000,
        status: 'off_plan',
        buildingPermitNumber: 'DLD-12345',
        images: ['/img/1.jpg'],
      });
      expect(offPlan.id).toBe('p-1');
      expect(offPlan.status).toBe('Off-Plan');
      expect(offPlan.dldValidated).toBe(true);
      expect(offPlan.images).toEqual(['/img/1.jpg']);

      const resale = mapServerPropertyToWebProperty({ status: 'resale', buildingPermitNumber: null });
      expect(resale.status).toBe('Resale');
      expect(resale.dldValidated).toBe(false);
      expect(resale.images).toEqual(['/images/dubai-skyline.jpg']);
    });
  });

  describe('fetchDubaiAreas', () => {
    it('returns areas on 200 and [] on error', async () => {
      vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValueOnce({
          ok: true,
          json: async () => ({ data: [{ id: '1', slug: 'dubai-marina', name: 'Dubai Marina' }] }),
        })
      );
      const areas = await fetchDubaiAreas();
      expect(areas).toHaveLength(1);
      expect(areas[0].slug).toBe('dubai-marina');

      vi.stubGlobal('fetch', vi.fn().mockRejectedValueOnce(new Error('network')));
      const empty = await fetchDubaiAreas();
      expect(empty).toEqual([]);
    });
  });

  describe('fetchVerifiedInventory', () => {
    it('falls back to FEATURED_PROPERTIES or ALL_PROPERTIES when server fails', async () => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
      const featured = await fetchVerifiedInventory({ featuredOnly: true });
      expect(featured).toEqual(FEATURED_PROPERTIES);

      const all = await fetchVerifiedInventory({ featuredOnly: false });
      expect(all).toEqual(ALL_PROPERTIES);
    });
  });

  describe('fetchPublicRentals & fetchPublicRentalBySlug', () => {
    it('filters and sorts fallback rentals when server is unreachable', async () => {
      vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
      const rentals = await fetchPublicRentals({ sort: 'price_asc' });
      expect(rentals.length).toBeGreaterThan(0);
      if (rentals.length > 1) {
        expect(rentals[0].annualRentAed).toBeLessThanOrEqual(rentals[1].annualRentAed);
      }

      const firstSlug = FALLBACK_WEB_RENTALS[0]?.slug;
      if (firstSlug) {
        const found = await fetchPublicRentalBySlug(firstSlug);
        expect(found?.slug).toBe(firstSlug);
      }
      const missing = await fetchPublicRentalBySlug('non-existent-slug-xyz');
      expect(missing).toBeNull();
    });
  });

  describe('captureWhatsAppLeadToLinda', () => {
    it('returns success with leadId on 200 and false on failure', async () => {
      vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValueOnce({
          ok: true,
          json: async () => ({ leadId: 'lead-999' }),
        })
      );
      const okRes = await captureWhatsAppLeadToLinda({ inquiryText: 'Interested in Palm Villa' });
      expect(okRes).toEqual({ success: true, leadId: 'lead-999' });

      vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce({ ok: false }));
      const failRes = await captureWhatsAppLeadToLinda({ inquiryText: 'Test' });
      expect(failRes).toEqual({ success: false });
    });
  });
});
