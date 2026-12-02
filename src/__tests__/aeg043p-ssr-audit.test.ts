import { describe, it, expect } from 'vitest';

const FORBIDDEN_AEG043P_KEYS = [
  'doorNumber',
  'plotNumber',
  'dewaPremiseNo',
  'sdNumber',
  'municipalityNo',
];

function auditPublicHtmlForLeaks(html: string): string[] {
  return FORBIDDEN_AEG043P_KEYS.filter(key => html.includes(`"${key}"`) || html.includes(`${key}:`));
}

describe('AEG-043-P SSR HTML Public Privacy Audit', () => {
  it('passes when public SSR HTML only contains masked or public listing fields', () => {
    const safeHtml = '<main><h1>Vardon 3BR Townhouse</h1><p>AED 1,650,000</p></main>';
    expect(auditPublicHtmlForLeaks(safeHtml)).toEqual([]);
  });

  it('flags unmasked doorNumber or dewaPremiseNo in SSR HTML', () => {
    const leakyHtml = '<script>window.__DATA__={"doorNumber":"V-104","dewaPremiseNo":"998877"}</script>';
    expect(auditPublicHtmlForLeaks(leakyHtml)).toEqual(['doorNumber', 'dewaPremiseNo']);
  });
});
