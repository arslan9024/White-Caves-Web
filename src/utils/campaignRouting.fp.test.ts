import { describe, it, expect } from 'vitest';
import { resolvePublicCampaignRoute } from './campaignRouting.fp';

describe('resolvePublicCampaignRoute', () => {
  it('routes The Valley inquiries to Dina Colson', () => {
    expect(resolvePublicCampaignRoute({ community: 'the-valley' })).toEqual({
      campaignManager: 'dina-colson',
      campaignManagerName: 'Dina Colson',
      community: 'the-valley',
    });
    expect(resolvePublicCampaignRoute({ pathname: '/communities/the-valley' }).campaignManager).toBe('dina-colson');
  });

  it('routes DAMAC Hills 2 / Akoya / DH2 inquiries to Yamina Belkasem', () => {
    expect(resolvePublicCampaignRoute({ community: 'damac-hills-2' })).toEqual({
      campaignManager: 'yamina-belkasem',
      campaignManagerName: 'Yamina Belkasem',
      community: 'damac-hills-2',
    });
    expect(resolvePublicCampaignRoute({ cluster: 'Akoya Oxygen' }).campaignManager).toBe('yamina-belkasem');
    expect(resolvePublicCampaignRoute({ pathname: '/rent/dh2' }).campaignManager).toBe('yamina-belkasem');
  });

  it('falls back to Linda for general inquiries', () => {
    expect(resolvePublicCampaignRoute({ community: 'downtown-dubai' })).toEqual({
      campaignManager: 'linda',
      campaignManagerName: 'Linda',
    });
    expect(resolvePublicCampaignRoute({})).toEqual({
      campaignManager: 'linda',
      campaignManagerName: 'Linda',
    });
  });
});
