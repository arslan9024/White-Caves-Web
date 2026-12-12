import { describe, it, expect } from 'vitest';
import { resolveExpiredListingRedirect } from './expiredListingRedirect.fp';

describe('expiredListingRedirect.fp', () => {
  it('redirects expired listing to active comparable in the same DH2 cluster', () => {
    expect(
      resolveExpiredListingRedirect('vardon', [
        { slug: 'vardon-3br-101', clusterSlug: 'vardon', active: false },
        { slug: 'vardon-3br-102', clusterSlug: 'vardon', active: true },
      ])
    ).toBe('/properties/vardon-3br-102');
  });

  it('falls back to cluster landing page when no active comparable exists', () => {
    expect(resolveExpiredListingRedirect('primrose', [])).toBe(
      '/communities/damac-hills-2/primrose'
    );
  });
});
