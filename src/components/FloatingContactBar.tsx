import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/data/siteConfig';

export default function FloatingContactBar() {
  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-3.5 rounded-full shadow-2xl shadow-emerald-900/25 transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp Pickup</span>
      </a>

      {/* Mobile Sticky Bottom Dual Action Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-[0_-6px_20px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={siteConfig.contact.phoneHref}
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-navy text-white font-bold text-xs active:scale-95 transition-transform"
          >
            <Phone className="w-4 h-4 text-brand-orange" />
            <span>Call Now</span>
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs active:scale-95 transition-transform"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Book</span>
          </a>
        </div>
      </div>
    </>
  );
}
