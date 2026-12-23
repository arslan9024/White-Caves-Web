'use client';

import { useState } from 'react';
import { Calendar, Clock, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '@/data/nav.data';

interface InstantViewingSchedulerProps {
  propertyTitle: string;
  propertyId: string;
}

const VIEWING_DAYS = ['Today', 'Tomorrow', 'This Weekend'] as const;
const VIEWING_SLOTS = ['10:00 AM', '02:00 PM', '05:30 PM'] as const;

export const InstantViewingScheduler = ({
  propertyTitle,
  propertyId,
}: InstantViewingSchedulerProps) => {
  const [selectedDay, setSelectedDay] = useState<string>(VIEWING_DAYS[1]);
  const [selectedSlot, setSelectedSlot] = useState<string>(VIEWING_SLOTS[0]);

  const message = encodeURIComponent(
    `Hello White Caves, I would like to book a private viewing for "${propertyTitle}" (Ref: ${propertyId}) on ${selectedDay} at ${selectedSlot}.`
  );
  const whatsappBookingUrl = `${WHATSAPP_LINK}?text=${message}`;

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/60 p-5 space-y-4">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
        <Calendar className="w-3.5 h-3.5" />
        Instant Private Viewing
      </div>

      <div>
        <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-2">
          Preferred Day
        </p>
        <div className="grid grid-cols-3 gap-2">
          {VIEWING_DAYS.map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={`py-2 px-2.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                selectedDay === day
                  ? 'bg-[#E31E24] text-white'
                  : 'bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-[#E31E24]'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-2 flex items-center gap-1">
          <Clock className="w-3 h-3" />
          Preferred Time (GST)
        </p>
        <div className="grid grid-cols-3 gap-2">
          {VIEWING_SLOTS.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setSelectedSlot(slot)}
              className={`py-2 px-2.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                selectedSlot === slot
                  ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900'
                  : 'bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400'
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <a
        href={whatsappBookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider py-3 px-4 shadow-md transition"
      >
        <MessageCircle className="w-4 h-4" />
        Confirm {selectedDay} • {selectedSlot} via WhatsApp
      </a>
    </div>
  );
};
