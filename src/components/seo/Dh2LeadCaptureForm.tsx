'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, User, Phone, Mail } from 'lucide-react';
import { resolvePublicCampaignRoute } from '@/utils/campaignRouting.fp';

interface Dh2LeadCaptureFormProps {
  cluster: string;
  layout?: string;
}

export function Dh2LeadCaptureForm({ cluster, layout }: Dh2LeadCaptureFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    const route = resolvePublicCampaignRoute({ community: 'damac-hills-2', cluster });

    try {
      const res = await fetch('/api/webhooks/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email: email || undefined,
          cluster,
          layout,
          source: 'dh2-cluster-seo',
          campaign_manager: route.campaignManager,
          community: route.community,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; leadId?: string };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error ?? 'Unable to submit request. Please try WhatsApp.');
        return;
      }
      setStatus('success');
      setFeedback(`Viewing request received (${data.leadId}). ${route.campaignManagerName} will contact you shortly.`);
      setName('');
      setPhone('');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please contact Linda directly on WhatsApp.');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/70 p-6 space-y-4"
    >
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Book a Direct Viewing in {cluster}
        </h2>
        <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
          {layout ? `Layout: ${layout} • ` : ''}RERA ORN 44483 • Instant CRM &amp; WhatsApp Desk
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="flex items-center gap-2 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-2 text-sm">
          <User size={15} className="text-slate-400 shrink-0" />
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name *"
            className="w-full bg-transparent outline-none text-slate-900 dark:text-white"
          />
        </label>

        <label className="flex items-center gap-2 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-2 text-sm">
          <Phone size={15} className="text-slate-400 shrink-0" />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="UAE / WhatsApp Phone *"
            className="w-full bg-transparent outline-none text-slate-900 dark:text-white"
          />
        </label>

        <label className="flex items-center gap-2 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-2 text-sm">
          <Mail size={15} className="text-slate-400 shrink-0" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email (optional)"
            className="w-full bg-transparent outline-none text-slate-900 dark:text-white"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center gap-2 rounded-lg bg-[#EF4444] hover:bg-red-600 disabled:opacity-60 px-5 py-2.5 text-sm font-semibold text-white transition"
        >
          <Send size={15} />
          {status === 'submitting' ? 'Sending...' : 'Request Viewing'}
        </button>

        {status === 'success' && (
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 size={15} /> {feedback}
          </p>
        )}
        {status === 'error' && (
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
            <AlertCircle size={15} /> {feedback}
          </p>
        )}
      </div>
    </form>
  );
}
