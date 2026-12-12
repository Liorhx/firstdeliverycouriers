'use client';

import React, { useState } from 'react';
import { MessageCircle, Phone, MapPin, Calendar, ArrowRight, ShieldCheck, Briefcase } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import type { ContactData } from '@/lib/contactStore';

const serviceOptions = [
  'Lodge Booking',
  'Bus Ticket Booking',
  'Airport / Flight Booking',
  'Train / All Tickets Booking',
  'Courier / Parcel Pickup',
];

export default function QuickBookingForm({ contact }: { contact: ContactData }) {
  const [serviceType, setServiceType] = useState(serviceOptions[0]);
  const [locationOrRoute, setLocationOrRoute] = useState('');
  const [dateOrPickup, setDateOrPickup] = useState('');
  const [guestsOrDetails, setGuestsOrDetails] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${siteConfig.brand.name}! I would like to request a booking:`,
      `• Service: ${serviceType}`,
      `• City / Route / Location: ${locationOrRoute.trim() || 'Not specified'}`,
      `• Date / Timing: ${dateOrPickup.trim() || 'Flexible / Urgent'}`,
      `• Guests / Weight / Details: ${guestsOrDetails.trim() || 'Will confirm on call/chat'}`,
      `Please share availability and best rates.`,
    ];
    const url = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 p-4 sm:p-7 shadow-2xl text-slate-900 animate-fade-up-delay-1">
      <div className="flex items-center justify-between gap-2 pb-3 sm:pb-4 border-b border-slate-100">
        <div>
          <span className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-brand-orange">
            Instant Booking Desk
          </span>
          <h2 className="text-base sm:text-xl font-extrabold text-brand-navy mt-0.5">
            Book in 30 Seconds on WhatsApp
          </h2>
        </div>
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0 animate-float-gentle">
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 pt-3 sm:pt-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-brand-orange" />
            Select Service
          </label>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold focus:outline-none focus:border-brand-orange focus:bg-white"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            {serviceType === 'Lodge Booking'
              ? 'City / Area Near Station or Bus Stand'
              : serviceType === 'Courier / Parcel Pickup'
              ? 'Pickup Area to Drop City / Pin Code'
              : 'From City → To City / Airport'}
          </label>
          <input
            type="text"
            required
            value={locationOrRoute}
            onChange={(e) => setLocationOrRoute(e.target.value)}
            placeholder={
              serviceType === 'Lodge Booking'
                ? 'e.g. Near Railway Station / City Center'
                : 'e.g. Lucknow to Delhi / Airport'
            }
            className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>Date / Timing</span>
            </label>
            <input
              type="text"
              required
              value={dateOrPickup}
              onChange={(e) => setDateOrPickup(e.target.value)}
              placeholder="Today 8 PM"
              className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 truncate block">
              {serviceType === 'Lodge Booking'
                ? 'Rooms / Guests'
                : serviceType === 'Courier / Parcel Pickup'
                ? 'Approx. Weight'
                : 'Seats / Class'}
            </label>
            <input
              type="text"
              value={guestsOrDetails}
              onChange={(e) => setGuestsOrDetails(e.target.value)}
              placeholder={
                serviceType === 'Lodge Booking'
                  ? '1 AC Room'
                  : serviceType === 'Courier / Parcel Pickup'
                  ? '2 kg Box'
                  : '2 Seats AC'
              }
              className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Send Request on WhatsApp</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Prominent Direct Call Box inside Form */}
        <a
          href={contact.phoneHref}
          className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-orange-50 border border-slate-200 hover:border-orange-300 flex items-center justify-between gap-2 transition-colors"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Or Call Direct:</span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-black text-base sm:text-lg text-brand-navy tabular-nums">
            <Phone className="w-4 h-4 text-brand-orange shrink-0" />
            <span>{contact.phoneDisplay}</span>
          </span>
        </a>
      </form>
    </div>
  );
}
