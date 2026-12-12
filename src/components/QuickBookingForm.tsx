'use client';

import React, { useState } from 'react';
import { MessageCircle, Phone, MapPin, Calendar, ArrowRight, ShieldCheck, Briefcase } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/data/siteConfig';

const serviceOptions = [
  'Lodge Booking',
  'Bus Ticket Booking',
  'Airport / Flight Booking',
  'Train / All Tickets Booking',
  'Courier / Parcel Pickup',
];

export default function QuickBookingForm() {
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
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-2xl text-slate-900">
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-orange">
            Instant Booking Desk
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-brand-navy mt-0.5">
            Book in 30 Seconds on WhatsApp
          </h2>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
          <MessageCircle className="w-5 h-5" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 pt-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-brand-orange" />
            Select Service
          </label>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold focus:outline-none focus:border-brand-orange focus:bg-white"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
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
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              Date / Urgency
            </label>
            <input
              type="text"
              required
              value={dateOrPickup}
              onChange={(e) => setDateOrPickup(e.target.value)}
              placeholder="e.g. Today 8 PM / 15 Dec"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">
              {serviceType === 'Lodge Booking'
                ? 'Rooms / Guests'
                : serviceType === 'Courier / Parcel Pickup'
                ? 'Approx. Weight'
                : 'Passengers / Class'}
            </label>
            <input
              type="text"
              value={guestsOrDetails}
              onChange={(e) => setGuestsOrDetails(e.target.value)}
              placeholder={
                serviceType === 'Lodge Booking'
                  ? 'e.g. 1 AC Room, 2 Guests'
                  : serviceType === 'Courier / Parcel Pickup'
                  ? 'e.g. 2 kg Box'
                  : 'e.g. 2 Seats AC Sleeper'
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Send Request on WhatsApp</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Instant confirmation
          </span>
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex items-center gap-1 font-bold text-brand-navy hover:text-brand-orange"
          >
            <Phone className="w-3 h-3" />
            Or call {siteConfig.contact.phoneDisplay}
          </a>
        </div>
      </form>
    </div>
  );
}
