/**
 * ============================================================================
 * UTM CAMPAIGN CAPTURE — PURE FP (AEG-046 & WHATSAPP LINDA ATTRIBUTION)
 * ============================================================================
 * Preserves incoming `utm_campaign` query param for POST /api/leads &
 * WhatsApp Linda CTA without leaking any AEG-043-P private fields.
 * ============================================================================
 */

export function extractUtmCampaign(search: string): string | null {
  if (!search) {
    return null;
  }
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  const raw = params.get('utm_campaign')?.trim();
  if (!raw) {
    return null;
  }
  return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 120) || null;
}

export function appendUtmToWhatsAppUrl(
  baseUrl: string,
  utmCampaign: string | null,
): string {
  if (!utmCampaign) {
    return baseUrl;
  }
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}utm_campaign=${encodeURIComponent(utmCampaign)}`;
}
