'use client';

import React, { useState } from 'react';
import { Phone, MessageCircle, Menu, X, Clock } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import type { ContactData } from '@/lib/contactStore';

const navLinks = [
  { label: 'Courier Pickup', href: '#courier-pickup' },
  { label: 'Courier Services', href: '#services' },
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
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl shadow-sm group-hover:scale-105 transition-transform shrink-0 overflow-hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 64 64"
                fill="none"
                className="w-full h-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="navBgGrad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0F172A" />
                    <stop offset="100%" stopColor="#0B132B" />
                  </linearGradient>
                  <linearGradient id="navAccentGrad" x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FB923C" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </linearGradient>
                </defs>
                <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#navBgGrad)" />
                <rect x="3" y="3" width="58" height="58" rx="15" stroke="#1E293B" strokeWidth="2" />
                <path
                  d="M14 44C18 50 25 53 33 53C44.5 53 53 44.5 53 33"
                  stroke="url(#navAccentGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.45"
                />
                <path
                  d="M23.5 18.5C22.4 16 19.6 15.2 17.5 16.5C15.1 18 14 20.8 14.5 24C16 34.4 25.6 44 36 45.5C39.2 46 42 44.9 43.5 42.5C44.8 40.4 44 37.6 41.5 36.5L36.8 34.4C35 33.6 32.9 34.2 31.8 35.8L30.3 37.8C27.2 36.1 24.4 33.3 22.7 30.2L24.7 28.7C26.3 27.6 26.9 25.5 26.1 23.7L23.5 18.5Z"
                  fill="url(#navAccentGrad)"
                />
                <path
                  d="M35 20.5C38.6 21.1 41.4 23.9 42 27.5"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M35 14C42.2 14.9 47.6 20.3 48.5 27.5"
                  stroke="#FDBA74"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="49" cy="15" r="5.5" fill="#10B981" stroke="#0B132B" strokeWidth="2.5" />
              </svg>
            </div>
            <div className="leading-tight min-w-0">
              <span className="block font-extrabold text-sm sm:text-lg text-brand-navy tracking-tight truncate">
                {siteConfig.brand.shortName}
                <span className="text-brand-orange"> India</span>
              </span>
              <span className="block text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-500 truncate">
                bookoncallindia.com • Courier &amp; Parcel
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
