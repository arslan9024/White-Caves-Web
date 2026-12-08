'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, User, Phone, Mail } from 'lucide-react';
import { resolvePublicCampaignRoute } from '@/utils/campaignRouting.fp';

interface CommunityLeadCaptureFormProps {
  communitySlug: string;
  communityName: string;
}

export function CommunityLeadCaptureForm({
  communitySlug,
  communityName,
}: CommunityLeadCaptureFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const route = resolvePublicCampaignRoute({ community: communitySlug });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/webhooks/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email: email || undefined,
          source: `community-${communitySlug}`,
          campaign_manager: route.campaignManager,
          community: route.community ?? communitySlug,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; leadId?: string };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error ?? 'Unable to submit request. Please try WhatsApp.');
        return;
      }
      setStatus('success');
      setFeedback(
        `Inquiry received (${data.leadId ?? 'confirmed'}). ${route.campaignManagerName} will contact you shortly.`
      );
      setName('');
      setPhone('');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback(`Network error. Please contact ${route.campaignManagerName} directly on WhatsApp.`);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 space-y-4"
    >
      <div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#E31E24]">
          Private Advisory · {route.campaignManagerName}
        </p>
        <h3 className="text-lg font-black mt-1">Request {communityName} Availability</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="relative block">
          <User size={14} className="absolute left-3 top-3 text-zinc-400" />
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs"
          />
        </label>
        <label className="relative block">
          <Phone size={14} className="absolute left-3 top-3 text-zinc-400" />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+971 50 000 0000"
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs"
          />
        </label>
        <label className="relative block">
          <Mail size={14} className="absolute left-3 top-3 text-zinc-400" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email (optional)"
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E31E24] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#c8191e] disabled:opacity-60"
      >
        <Send size={14} />
        {status === 'submitting' ? 'Submitting...' : 'Request Consultation'}
      </button>

      {status === 'success' && (
        <p className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 size={14} /> {feedback}
        </p>
      )}
      {status === 'error' && (
        <p className="flex items-center gap-2 text-xs text-red-600 dark:text-red-400">
          <AlertCircle size={14} /> {feedback}
        </p>
      )}
    </form>
  );
}
