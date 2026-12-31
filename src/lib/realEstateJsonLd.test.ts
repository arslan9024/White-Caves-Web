import { describe, it, expect } from 'vitest';
import { buildRealEstateListingJsonLd } from './realEstateJsonLd';

describe('buildRealEstateListingJsonLd', () => {
  it('builds valid schema.org RealEstateListing JSON-LD', () => {
    const ld = buildRealEstateListingJsonLd({
      id: 'prop-101',
      title: 'Palm Jumeirah Signature Villa',
      description: '6BR beachfront villa with private pool',
      url: 'https://whitecaves.com/en/properties/palm-jumeirah-villa',
      priceAed: 45_000_000,
      addressLocality: 'Palm Jumeirah, Dubai',
      bedrooms: 6,
      areaSqFt: 12500,
    });

    expect(ld['@type']).toBe('RealEstateListing');
    expect(ld.offers.price).toBe(45_000_000);
    expect(ld.offers.priceCurrency).toBe('AED');
    expect(ld.address?.addressCountry).toBe('AE');
    expect(ld.floorSize?.unitCode).toBe('FTK');
  });
});
