// 1. Pure FP Teaser Redirect Builder for White-Caves-Web (:3001 -> auth.whitecaves.com / auth.localhost:5173)
export type TeaserRoleIntent = 'tenant' | 'buyer' | 'landlord' | 'seller' | 'staff';

export const TEASER_ROLE_OPTIONS: ReadonlyArray<{
  value: TeaserRoleIntent;
  label: string;
}> = [
  { value: 'tenant', label: 'Tenant' },
  { value: 'buyer', label: 'Buyer' },
  { value: 'landlord', label: 'Landlord' },
  { value: 'seller', label: 'Seller' },
  { value: 'staff', label: 'Staff / Agent' },
] as const;

export const MASKED_TEASER_PLACEHOLDER = 'Unit: •••• | DEWA: •••• — Sign in to unlock' as const;

export interface TeaserRedirectParams {
  intent: TeaserRoleIntent;
  propertyId: string;
  returnPath?: string;
  isDev?: boolean;
}

/**
 * 2. Builds a deterministic auth gateway redirect URL with role-intent and propertyId.
 * Post-login, White-Caves-Server (:5000) & auth.* override spoofed intent with the user's true RBAC role.
 */
export function buildAuthTeaserRedirect(params: TeaserRedirectParams): string {
  const baseOrigin = params.isDev
    ? 'http://auth.localhost:5173'
    : 'https://auth.whitecaves.com';

  const safePropertyId = encodeURIComponent(params.propertyId.trim());
  const safeReturnPath = encodeURIComponent(
    params.returnPath ?? `/dashboard/properties/${params.propertyId.trim()}`,
  );

  return `${baseOrigin}/signin?intent=${encodeURIComponent(params.intent)}&propertyId=${safePropertyId}&returnPath=${safeReturnPath}`;
}
