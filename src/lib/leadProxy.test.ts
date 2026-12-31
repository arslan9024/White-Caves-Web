import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import { maskPhone, proxyLeadRequest } from './leadProxy';

describe('leadProxy', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe('maskPhone', () => {
    it('masks middle digits and handles short inputs', () => {
      expect(maskPhone('+971505760056')).toBe('+97****56');
      expect(maskPhone('1234')).toBe('****');
    });
  });

  describe('proxyLeadRequest', () => {
    it('returns 400 on invalid JSON', async () => {
      const req = new NextRequest('http://localhost:3001/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{invalid',
      });
      const res = await proxyLeadRequest(req, '/api/leads', 'test-source');
      expect(res.status).toBe(400);
    });

    it('returns 400 when name or phone is missing', async () => {
      const req = new NextRequest('http://localhost:3001/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Arslan' }),
      });
      const res = await proxyLeadRequest(req, '/api/leads', 'test-source');
      expect(res.status).toBe(400);
    });

    it('returns 201 with syncedToCrm=true when backend responds ok', async () => {
      vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValueOnce({
          ok: true,
          status: 200,
          json: async () => ({}),
        })
      );
      const req = new NextRequest('http://localhost:3001/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Arslan', phone: '+971505760056' }),
      });
      const res = await proxyLeadRequest(req, '/api/leads', 'test-source');
      expect(res.status).toBe(201);
      const data = (await res.json()) as { ok: boolean; syncedToCrm: boolean };
      expect(data.ok).toBe(true);
      expect(data.syncedToCrm).toBe(true);
    });
  });
});
