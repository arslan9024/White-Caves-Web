'use client';

import React from 'react';
import { Phone } from 'lucide-react';
import { dispatchToSanctumMesh } from '@/lib/sanctumDispatch';

interface WhatsAppLindaButtonProps {
  href: string;
  propertyId: string;
  propertySlug: string;
  title: string;
  community: string;
}

export function WhatsAppLindaButton({
  href,
  propertyId,
  propertySlug,
  title,
  community,
}: WhatsAppLindaButtonProps) {
  const handleClick = () => {
    void dispatchToSanctumMesh({
      sourceChannel: 'WEB_WHATSAPP_LINDA',
      intent: `WhatsApp Linda inquiry for ${title} in ${community}`,
      payload: {
        propertyId,
        propertySlug,
        title,
        community,
      },
    });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-linda-cta"
      onClick={handleClick}
      className="w-full py-3.5 rounded-xl bg-[#25D366] text-zinc-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-90 transition"
    >
      <Phone size={15} /> WhatsApp Linda / Agent Instantly
    </a>
  );
}
