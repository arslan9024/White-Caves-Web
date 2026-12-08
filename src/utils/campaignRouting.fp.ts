// Pure FP module (AEG-046): Public portal campaign manager routing

export type PublicCampaignRoute = {
  campaignManager: 'dina-colson' | 'yamina-belkasem' | 'linda';
  campaignManagerName: 'Dina Colson' | 'Yamina Belkasem' | 'Linda';
  community?: 'the-valley' | 'damac-hills-2';
};

/**
 * Route public portal inquiries by community/cluster/path:
 * - The Valley -> Dina Colson (community=the-valley)
 * - DAMAC Hills 2 / Akoya -> Yamina Belkasem (community=damac-hills-2)
 * - General CTAs -> Linda (fallback)
 */
export function resolvePublicCampaignRoute(input: {
  community?: string;
  cluster?: string;
  pathname?: string;
}): PublicCampaignRoute {
  const tokens = `${input.community ?? ''} ${input.cluster ?? ''} ${input.pathname ?? ''}`.toLowerCase();

  if (tokens.includes('the-valley') || tokens.includes('the valley')) {
    return {
      campaignManager: 'dina-colson',
      campaignManagerName: 'Dina Colson',
      community: 'the-valley',
    };
  }

  if (
    tokens.includes('damac-hills-2') ||
    tokens.includes('damac hills 2') ||
    tokens.includes('dh2') ||
    tokens.includes('akoya')
  ) {
    return {
      campaignManager: 'yamina-belkasem',
      campaignManagerName: 'Yamina Belkasem',
      community: 'damac-hills-2',
    };
  }

  return {
    campaignManager: 'linda',
    campaignManagerName: 'Linda',
  };
}
