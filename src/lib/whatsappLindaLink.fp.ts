// src/lib/whatsappLindaLink.fp.ts
// Pure FP WhatsApp Linda deep-link attribution builder for White-Caves-Web CTAs.

export interface WhatsAppLindaLinkInput {
  phoneDigits?: string;
  utmSource: string;
  cluster?: string;
  unitRef?: string;
}

const DEFAULT_LINDA_PHONE = '971505760056';

export function buildWhatsAppLindaDeepLink(input: WhatsAppLindaLinkInput): string {
  const digits = (input.phoneDigits ?? DEFAULT_LINDA_PHONE).replace(/\D/g, '');
  const parts = [`Hi Linda, I'm interested in a property`];
  if (input.cluster) parts.push(`in ${input.cluster.trim()}`);
  if (input.unitRef) parts.push(`(Ref: ${input.unitRef.trim()})`);
  parts.push(`[src:${input.utmSource.trim()}]`);

  const text = encodeURIComponent(parts.join(' '));
  return `https://wa.me/${digits}?text=${text}`;
}
