import { describe, it, expect } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from './route';

describe('POST /api/webhooks/leads', () => {
  it('returns 400 when name or phone is missing', async () => {
    const req = new NextRequest('http://localhost:3001/api/webhooks/leads', {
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

  it('returns 201 with leadId when valid lead payload is provided', async () => {
    const req = new NextRequest('http://localhost:3001/api/webhooks/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Arslan Test',
        phone: '+971505760056',
        cluster: 'Pacifica',
        layout: '3BR Townhouse',
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(201);
    const data = (await res.json()) as { ok: boolean; leadId: string; timestamp: string };
    expect(data.ok).toBe(true);
    expect(data.leadId).toMatch(/^wc-lead-/);
    expect(typeof data.timestamp).toBe('string');
  });

  it('returns 429 with Retry-After header when rate limit is exceeded', async () => {
    const ip = '203.0.113.99';
    let lastStatus = 200;
    let retryAfter: string | null = null;

    for (let i = 0; i < 15; i += 1) {
      const req = new NextRequest('http://localhost:3001/api/webhooks/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-forwarded-for': ip,
        },
        body: JSON.stringify({ name: 'Test User' }),
      });
      const res = await POST(req);
      lastStatus = res.status;
      if (res.status === 429) {
        retryAfter = res.headers.get('Retry-After');
        break;
      }
    }

    expect(lastStatus).toBe(429);
    expect(retryAfter).toBeTruthy();
  });
});
