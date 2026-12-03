import { describe, it, expect, vi, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from './route';

describe('POST /api/viewings', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns 400 when name or phone is missing', async () => {
    const req = new NextRequest('http://localhost:3001/api/viewings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: '+971501234567' }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const data = (await res.json()) as { ok: boolean; error: string };
    expect(data.ok).toBe(false);
  });

  it('returns 202 queued fallback and logs structured masked error when backend returns 503', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response('Service Unavailable', { status: 503 })
    );
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const req = new NextRequest('http://localhost:3001/api/viewings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Viewing Lead',
        phone: '+971509876543',
        propertyId: 'prop-123',
        preferredDate: '2026-12-10',
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(202);
    const data = (await res.json()) as {
      ok: boolean;
      syncedToCrm: boolean;
      queued: boolean;
    };
    expect(data.ok).toBe(true);
    expect(data.syncedToCrm).toBe(false);
    expect(data.queued).toBe(true);

    expect(errorSpy).toHaveBeenCalledTimes(1);
    const logged = JSON.parse(String(errorSpy.mock.calls[0][0])) as {
      event: string;
      endpoint: string;
      status: number;
      maskedPhone: string;
    };
    expect(logged.event).toBe('lead_proxy_backend_error');
    expect(logged.endpoint).toBe('/api/viewings');
    expect(logged.status).toBe(503);
    expect(logged.maskedPhone).toBe('+97****43');
  });
});
