'use client';

import React, { useState } from 'react';
import { MessageCircle, Phone, MapPin, Calendar, ArrowRight, ShieldCheck, Package } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import type { ContactData } from '@/lib/contactStore';

const courierOptions = [
  'Same-Day Local Courier',
  'Pan-India Express Parcel',
  'Urgent Document / Envelope',
  'Fragile / Heavy Box Cargo',
  'Business / Bulk Pickup',
];

export default function QuickBookingForm({ contact }: { contact: ContactData }) {
  const [courierType, setCourierType] = useState(courierOptions[0]);
  const [pickupToDrop, setPickupToDrop] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [parcelWeight, setParcelWeight] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${siteConfig.brand.name}! I would like to book a courier pickup:`,
      `• Courier Type: ${courierType}`,
      `• Pickup Area → Drop City / Pin Code: ${pickupToDrop.trim() || 'Not specified'}`,
      `• Preferred Pickup Time: ${pickupTime.trim() || 'As soon as possible'}`,
      `• Parcel Weight / Items: ${parcelWeight.trim() || 'Will confirm on call/chat'}`,
      `Please share shipping rates and rider arrival time.`,
    ];
    const url = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 p-4 sm:p-7 shadow-2xl text-slate-900 animate-fade-up-delay-1">
      <div className="flex items-center justify-between gap-2 pb-3 sm:pb-4 border-b border-slate-100">
        <div>
          <span className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-brand-orange">
            Instant Courier Dispatch
          </span>
          <h2 className="text-base sm:text-xl font-extrabold text-brand-navy mt-0.5">
            Schedule Pickup in 30 Seconds
          </h2>
        </div>
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0 animate-float-gentle">
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 pt-3 sm:pt-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Package className="w-3.5 h-3.5 text-brand-orange" />
            Select Courier Service
          </label>
          <select
            value={courierType}
            onChange={(e) => setCourierType(e.target.value)}
            className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold focus:outline-none focus:border-brand-orange focus:bg-white"
          >
            {courierOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            Pickup Area → Drop City / Pin Code
          </label>
          <input
            type="text"
            required
            value={pickupToDrop}
            onChange={(e) => setPickupToDrop(e.target.value)}
            placeholder="e.g. Gomti Nagar to Delhi 110001"
            className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>Pickup Time</span>
            </label>
            <input
              type="text"
              required
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              placeholder="Today 4 PM"
              className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 truncate block">
              Approx. Weight / Type
            </label>
            <input
              type="text"
              value={parcelWeight}
              onChange={(e) => setParcelWeight(e.target.value)}
              placeholder="2 kg Box / Docs"
              className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Request Pickup on WhatsApp</span>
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
