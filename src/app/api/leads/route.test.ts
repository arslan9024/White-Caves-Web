import { describe, it, expect, vi, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from './route';

describe('POST /api/leads', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns 400 when name or phone is missing', async () => {
    const req = new NextRequest('http://localhost:3001/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test User' }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const data = (await res.json()) as { ok: boolean; error: string };
    expect(data.ok).toBe(false);
    expect(data.error).toContain('required');
  });

  it('returns 201 when backend CRM responds ok', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ id: 'crm-1' }), { status: 201 })
    );

    const req = new NextRequest('http://localhost:3001/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Arslan Test', phone: '+971505760056' }),
    });
    const res = await POST(req);
    expect(res.status).toBe(201);
    const data = (await res.json()) as { ok: boolean; syncedToCrm: boolean; queued: boolean };
    expect(data.ok).toBe(true);
    expect(data.syncedToCrm).toBe(true);
    expect(data.queued).toBe(false);
  });

  it('returns 202 queued fallback and logs structured masked error when backend is unreachable', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('ECONNREFUSED'));
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const req = new NextRequest('http://localhost:3001/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Tenant Lead', phone: '+971501234567' }),
    });
    const res = await POST(req);
    expect(res.status).toBe(202);
    const data = (await res.json()) as {
      ok: boolean;
      leadId: string;
      syncedToCrm: boolean;
      queued: boolean;
    };
    expect(data.ok).toBe(true);
    expect(data.syncedToCrm).toBe(false);
    expect(data.queued).toBe(true);
    expect(data.leadId).toMatch(/^wc-lead-/);

    expect(errorSpy).toHaveBeenCalledTimes(1);
    const logged = JSON.parse(String(errorSpy.mock.calls[0][0])) as {
      event: string;
      endpoint: string;
      maskedPhone: string;
      reason: string;
    };
    expect(logged.event).toBe('lead_proxy_unreachable');
    expect(logged.endpoint).toBe('/api/leads');
    expect(logged.maskedPhone).toBe('+97****67');
    expect(logged.reason).toBe('ECONNREFUSED');
  });
});
