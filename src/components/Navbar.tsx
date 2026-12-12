'use client';

import React, { useState } from 'react';
import { Phone, MessageCircle, Menu, X, PackageCheck, Clock } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/data/siteConfig';

const navLinks = [
  { label: 'Lodge Booking', href: '#lodge-booking' },
  { label: 'All Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Announcement / Quick Contact Strip */}
      <div className="bg-brand-navy text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-brand-orange" />
              <span>{siteConfig.contact.hours}</span>
            </span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="hidden sm:inline text-emerald-400 font-semibold">
              Lodge • Bus • Airport • Tickets &amp; Courier On Call
            </span>
          </div>
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-brand-orange transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-brand-orange" />
            <span>Booking Call: {siteConfig.contact.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-brand-navy flex items-center justify-center text-white shadow-sm group-hover:bg-brand-orange transition-colors">
              <PackageCheck className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <span className="block font-extrabold text-base sm:text-lg text-brand-navy tracking-tight">
                {siteConfig.brand.shortName}
                <span className="text-brand-orange"> Travel &amp; Couriers</span>
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Lodge • Bus • Airport • Tickets • Parcel
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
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
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-brand-navy font-bold text-xs transition-all"
            >
              <Phone className="w-4 h-4 text-brand-orange" />
              <span>Call Now</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 shadow-lg">
            <div className="flex flex-col space-y-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-3 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-navy"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-300 font-bold text-xs text-brand-navy"
              >
                <Phone className="w-4 h-4 text-brand-orange" />
                Call Now
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
