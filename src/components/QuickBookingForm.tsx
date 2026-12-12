'use client';

import React, { useState } from 'react';
import { MessageCircle, Phone, MapPin, Package, ArrowRight, ShieldCheck } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/data/siteConfig';

const parcelTypes = ['Document / File', 'Standard Parcel', 'Fragile / Electronics', 'Business Bulk'];

export default function QuickBookingForm() {
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropLocation, setDropLocation] = useState('');
  const [parcelType, setParcelType] = useState(parcelTypes[1]);
  const [weight, setWeight] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${siteConfig.brand.name}! I want to book a courier pickup.`,
      `• Pickup From: ${pickupLocation.trim() || 'Not specified'}`,
      `• Deliver To: ${dropLocation.trim() || 'Not specified'}`,
      `• Parcel Type: ${parcelType}`,
      `• Approx. Weight: ${weight.trim() || 'Will confirm on chat'}`,
      `Please share the best rate and pickup time.`,
    ];
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-2xl text-slate-900">
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-orange">
            Instant Quote & Pickup
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-brand-navy mt-0.5">
            Book Courier in 30 Seconds
          </h2>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
          <MessageCircle className="w-5 h-5" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 pt-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-brand-orange" />
            Pickup Area / Pin Code
          </label>
          <input
            type="text"
            required
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            placeholder="e.g. Sector 18, Main Market / 226010"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            Drop City / Pin Code
          </label>
          <input
            type="text"
            required
            value={dropLocation}
            onChange={(e) => setDropLocation(e.target.value)}
            placeholder="e.g. Delhi / Mumbai / 110001"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5 text-slate-500" />
              Package Type
            </label>
            <select
              value={parcelType}
              onChange={(e) => setParcelType(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:outline-none focus:border-brand-orange focus:bg-white"
            >
              {parcelTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Approx. Weight</label>
            <input
              type="text"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g. 1.5 kg"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Get Instant Rate on WhatsApp</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Free doorstep pickup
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
