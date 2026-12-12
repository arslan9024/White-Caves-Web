/**
 * Pure FP 404 / Expired Listing Smart Redirect (Point 68).
 * Routes expired/rented property URLs to active comparable units in the same DH2 cluster.
 */

export interface ComparableListingCandidate {
  slug: string;
  clusterSlug: string;
  active: boolean;
}

export function resolveExpiredListingRedirect(
  clusterSlug: string,
  candidates: readonly ComparableListingCandidate[]
): string {
  const normalized = clusterSlug.trim().toLowerCase();
  const match = candidates.find(
    (c) => c.active && c.clusterSlug.trim().toLowerCase() === normalized
  );
  if (match) return `/properties/${match.slug}`;
  return normalized ? `/communities/damac-hills-2/${normalized}` : '/properties';
}
