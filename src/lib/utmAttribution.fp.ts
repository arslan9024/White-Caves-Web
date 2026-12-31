/**
 * ============================================================================
 * PUBLIC WEB UTM ATTRIBUTION & WHATSAPP LINDA CTA (AEG-043-P SAFE)
 * ============================================================================
 * Preserves incoming `utm_campaign` query parameters and forwards them to
 * `POST /api/leads` without exposing private property fields.
 */

export function extractUtmCampaign(search: string): string | null {
  const params = new URLSearchParams(search);
  const raw = params.get('utm_campaign')?.trim();
  if (!raw) return null;
  return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80) || null;
}

export function buildWhatsAppLindaHref(params: {
  readonly phoneNumber: string;
  readonly cluster?: string;
  readonly utmCampaign?: string | null;
}): string {
  const cleanPhone = params.phoneNumber.replace(/[^0-9]/g, '');
  const clusterText = params.cluster ? ` in ${params.cluster}, DAMAC Hills 2` : '';
  const utmSuffix = params.utmCampaign ? ` [ref:${params.utmCampaign}]` : '';
  const text = `Hi Linda, I would like to book a viewing${clusterText}.${utmSuffix}`;
  const url = new URL(`https://wa.me/${cleanPhone}`);
  url.searchParams.set('text', text);
  if (params.utmCampaign) {
    url.searchParams.set('utm_campaign', params.utmCampaign);
  }
  return url.toString();
}
