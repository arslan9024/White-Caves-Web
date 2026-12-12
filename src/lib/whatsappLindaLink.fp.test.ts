// src/lib/whatsappLindaLink.fp.test.ts
import { describe, expect, it } from 'vitest';
import { buildWhatsAppLindaDeepLink } from './whatsappLindaLink.fp';

describe('buildWhatsAppLindaDeepLink', () => {
  it('builds a wa.me deep-link with utmSource, cluster, and unitRef attribution', () => {
    const url = buildWhatsAppLindaDeepLink({
      utmSource: 'web_portal',
      cluster: 'DAMAC Hills 2 - Vardon',
      unitRef: 'WC-DH2-104',
    });
    expect(url).toContain('https://wa.me/971505760056?text=');
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    expect(decoded).toContain('DAMAC Hills 2 - Vardon');
    expect(decoded).toContain('WC-DH2-104');
    expect(decoded).toContain('[src:web_portal]');
  });
});
