'use client';

import React, { useState } from 'react';
import { Phone, MessageCircle, Menu, X, PackageCheck, Clock } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import type { ContactData } from '@/lib/contactStore';

const navLinks = [
  { label: 'Lodge Booking', href: '#lodge-booking' },
  { label: 'All Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ contact }: { contact: ContactData }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const waHref = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.defaultWhatsappMessage
  )}`;

  return (
    <>
      {/* Top Announcement / Prominent Helpline Strip */}
      <div className="bg-brand-navy text-slate-200 text-xs py-2 px-3 sm:px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs">
              <Clock className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <span className="sm:hidden">Open Daily: 7 AM – 11 PM</span>
              <span className="hidden sm:inline">{contact.hours}</span>
            </span>
          </div>
          <a
            href={contact.phoneHref}
            className="inline-flex items-center gap-1.5 bg-brand-orange/20 border border-brand-orange/50 px-2.5 py-1 rounded-full font-extrabold text-sm sm:text-base text-white hover:bg-brand-orange transition-colors tabular-nums shrink-0"
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-orange shrink-0" />
            <span>{contact.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2 sm:gap-2.5 group min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-brand-navy flex items-center justify-center text-white shadow-sm group-hover:bg-brand-orange transition-colors shrink-0">
              <PackageCheck className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="leading-tight min-w-0">
              <span className="block font-extrabold text-sm sm:text-lg text-brand-navy tracking-tight truncate">
                {siteConfig.brand.shortName}
                <span className="text-brand-orange"> Travel &amp; Couriers</span>
              </span>
              <span className="block text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-500 truncate">
                Lodge • Bus • Airport • Tickets • Parcel
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-5">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-slate-600 hover:text-brand-navy transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Call & WhatsApp CTAs */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href={contact.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-brand-navy bg-white hover:bg-slate-50 text-brand-navy font-extrabold text-sm lg:text-base tabular-nums transition-all"
            >
              <Phone className="w-4 h-4 text-brand-orange shrink-0" />
              <span>{contact.phoneDisplay}</span>
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 shrink-0"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 px-3 py-3 space-y-2.5 shadow-lg">
            <div className="flex flex-col space-y-0.5">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-3 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-navy"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-2 pt-2 border-t border-slate-100">
              <a
                href={contact.phoneHref}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-navy text-white font-extrabold text-base tabular-nums"
              >
                <Phone className="w-4 h-4 text-brand-orange" />
                <span>Call {contact.phoneDisplay}</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp {contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
