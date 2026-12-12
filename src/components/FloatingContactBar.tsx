import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import type { ContactData } from '@/lib/contactStore';

export default function FloatingContactBar({ contact }: { contact: ContactData }) {
  const waHref = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.defaultWhatsappMessage
  )}`;

  return (
    <>
      {/* Desktop Floating Direct Call + WhatsApp Pills */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-2.5">
        <a
          href={contact.phoneHref}
          aria-label={`Call ${contact.phoneDisplay}`}
          className="flex items-center gap-2.5 bg-brand-navy hover:bg-slate-800 text-white font-black text-base px-5 py-3 rounded-full shadow-2xl border border-slate-700 transition-transform hover:scale-105 tabular-nums animate-soft-ring"
        >
          <Phone className="w-5 h-5 text-brand-orange" />
          <span>{contact.phoneDisplay}</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-3.5 rounded-full shadow-2xl shadow-emerald-900/25 transition-transform hover:scale-105"
        >
          <MessageCircle className="w-5 h-5" />
          <span>WhatsApp Booking</span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Dual Action Bar with Full Phone Number */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-[0_-6px_20px_rgba(0,0,0,0.1)]">
        <div className="grid grid-cols-12 gap-2">
          <a
            href={contact.phoneHref}
            className="col-span-7 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-brand-navy text-white font-black text-sm tracking-tight tabular-nums active:scale-95 transition-transform shadow-sm"
          >
            <Phone className="w-4 h-4 text-brand-orange shrink-0" />
            <span>{contact.phoneDisplay}</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-5 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-emerald-600 text-white font-extrabold text-sm active:scale-95 transition-transform shadow-sm"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
