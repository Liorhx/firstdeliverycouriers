import React from 'react';
import Image from 'next/image';
import {
  Phone,
  MessageCircle,
  Zap,
  FileText,
  Package,
  Box,
  Truck,
  Headphones,
  CheckCircle2,
  Star,
  MapPin,
  Clock,
  Mail,
  ArrowRight,
  Award,
  Quote,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import QuickBookingForm from '@/components/QuickBookingForm';
import FaqSection from '@/components/FaqSection';
import FloatingContactBar from '@/components/FloatingContactBar';
import ScrollReveal from '@/components/ScrollReveal';
import { siteConfig, ServiceItem } from '@/data/siteConfig';
import { getContactData } from '@/lib/contactStore';

export const dynamic = 'force-dynamic';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'zap':
      return <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange" />;
    case 'file':
      return <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange" />;
    case 'package':
      return <Package className="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange" />;
    case 'box':
      return <Box className="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange" />;
    case 'headphones':
      return <Headphones className="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange" />;
    default:
      return <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange" />;
  }
}

export default async function HomePage() {
  const contact = await getContactData();
  const buildWa = (msg?: string) =>
    `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
      msg || contact.defaultWhatsappMessage
    )}`;

  return (
    <div className="min-h-screen flex flex-col pb-16 md:pb-0">
      <Navbar contact={contact} />

      <main className="flex-1">
        {/* =================================================================
            HERO SECTION
            ================================================================= */}
        <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-brand-slate to-[#0F172A] text-white">
          <div className="hidden sm:block absolute -top-24 -right-24 w-72 sm:w-96 h-72 sm:h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none animate-glow-drift" />
          <div className="hidden sm:block absolute -bottom-24 -left-24 w-72 sm:w-96 h-72 sm:h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none animate-glow-drift" />

          <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center">
              {/* Hero Left Content */}
              <div className="lg:col-span-7 space-y-3.5 sm:space-y-5 animate-fade-up">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-[11px] sm:text-xs font-bold text-orange-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Same-Day Doorstep Pickup • Pan-India Parcel Delivery</span>
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-[48px] font-extrabold tracking-tight leading-[1.15]">
                  Fast Doorstep{' '}
                  <span className="text-brand-orange">Courier &amp; Parcel</span>{' '}
                  Delivery On One Call.
                </h1>

                <p className="text-sm sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                  One direct call or WhatsApp message for{' '}
                  <strong className="text-white">30–60 Min Local Pickup</strong>,{' '}
                  <strong className="text-white">Urgent Documents</strong>,{' '}
                  <strong className="text-white">Safe Box Packing</strong>,{' '}
                  <strong className="text-white">Business Cartons</strong>, and{' '}
                  <strong className="text-white">Pan-India Air &amp; Surface Delivery</strong>.
                </p>

                {/* Prominent Large Phone Number Callout in Hero */}
                <a
                  href={contact.phoneHref}
                  className="inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-3 px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-orange-400/50 backdrop-blur-md transition-all hover:-translate-y-0.5 animate-soft-ring"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-brand-orange flex items-center justify-center text-white shrink-0 shadow">
                      <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div className="leading-tight">
                      <span className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-orange-300">
                        Direct Courier Pickup Helpline (Tap to Call)
                      </span>
                      <span className="block text-xl sm:text-3xl font-black text-white tracking-wide tabular-nums">
                        {contact.phoneDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-orange-300 sm:hidden shrink-0" />
                </a>

                {/* Primary Hero Action Buttons */}
                <div className="grid grid-cols-1 sm:flex sm:flex-row gap-2.5 sm:gap-3.5 pt-0.5">
                  <a
                    href={buildWa()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-xl sm:rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-950/30 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>WhatsApp {contact.phoneDisplay}</span>
                  </a>

                  <a
                    href={contact.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-xl sm:rounded-2xl bg-white hover:bg-slate-100 text-brand-navy font-black text-sm sm:text-lg shadow-lg transition-all hover:-translate-y-0.5 active:scale-[0.98] tabular-nums"
                  >
                    <Phone className="w-5 h-5 text-brand-orange shrink-0" />
                    <span>Call {contact.phoneDisplay}</span>
                  </a>
                </div>

                {/* Quick Trust Bullets */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 pt-1 text-[11px] sm:text-sm text-slate-200">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                    <span>30–60 Min Door Pickup</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                    <span>Sealed Safe Packing</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 col-span-2 sm:col-span-1">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                    <span>Photo Proof on Delivery</span>
                  </div>
                </div>
              </div>

              {/* Hero Right Quick Booking Card */}
              <div className="lg:col-span-5">
                <QuickBookingForm contact={contact} />
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            STATS TRUST BAR
            ================================================================= */}
        <section className="bg-slate-50 border-b border-slate-200">
          <ScrollReveal className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-7">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 text-center">
              {siteConfig.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white sm:bg-transparent rounded-xl py-2.5 px-2 sm:p-0 border border-slate-200/70 sm:border-0 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <p className="text-lg sm:text-3xl font-extrabold text-brand-navy tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-[11px] sm:text-sm font-semibold text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* =================================================================
            FEATURED COURIER PICKUP SPOTLIGHT
            ================================================================= */}
        <section id="courier-pickup" className="scroll-mt-16 py-6 sm:py-12 lg:py-16 bg-white border-b border-slate-100">
          <ScrollReveal className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-orange-50/70 via-white to-slate-50 rounded-2xl sm:rounded-3xl border border-orange-200/80 p-4 sm:p-8 lg:p-10 shadow-md sm:shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-10 items-center">
                {/* Courier Feature Image */}
                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/10] w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-slate-200 group">
                    <Image
                      src={siteConfig.courierSpotlight.image}
                      alt="Express Doorstep Courier and Parcel Pickup"
                      fill
                      priority
                      quality={80}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-brand-navy/90 backdrop-blur-sm text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow">
                      <Truck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-brand-orange" />
                      <span>Doorstep Pickup Desk</span>
                    </div>
                  </div>
                </div>

                {/* Courier Feature Details */}
                <div className="lg:col-span-6 space-y-3 sm:space-y-4">
                  <span className="inline-block text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-brand-orange bg-orange-100/80 px-2.5 py-1 rounded-full border border-orange-200">
                    {siteConfig.courierSpotlight.badge}
                  </span>

                  <div className="space-y-1 sm:space-y-2">
                    <h2 className="text-xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
                      {siteConfig.courierSpotlight.title}
                    </h2>
                    <p className="text-xs sm:text-sm font-bold text-slate-700">
                      {siteConfig.courierSpotlight.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
                    {siteConfig.courierSpotlight.description}
                  </p>

                  <ul className="space-y-1.5 sm:space-y-2">
                    {siteConfig.courierSpotlight.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-slate-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Large Phone Highlight for Courier Pickup */}
                  <a
                    href={contact.phoneHref}
                    className="flex items-center justify-between gap-3 p-3 sm:p-3.5 rounded-xl bg-brand-navy text-white hover:bg-slate-800 transition-all hover:-translate-y-0.5 shadow"
                  >
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-5 h-5 text-brand-orange shrink-0" />
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-orange-300 font-bold">
                          Courier Pickup Call Number
                        </span>
                        <span className="block text-lg sm:text-2xl font-black tracking-wide tabular-nums">
                          {contact.phoneDisplay}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-bold bg-brand-orange px-3 py-1.5 rounded-lg shrink-0">
                      Call Now
                    </span>
                  </a>

                  <div className="grid grid-cols-1 sm:flex sm:flex-row gap-2.5 pt-0.5">
                    <a
                      href={buildWa(
                        `Hello ${siteConfig.brand.name}! I want to book a Courier / Parcel Pickup. Please share pickup timing and rates.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm:flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all hover:-translate-y-0.5"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>Book Courier Pickup on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* =================================================================
            COURIER & PARCEL DELIVERY SERVICES
            ================================================================= */}
        <section id="services" className="scroll-mt-16 py-6 sm:py-12 lg:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-10">
            <ScrollReveal className="text-center max-w-2xl mx-auto space-y-2">
              <span className="inline-block text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-brand-orange bg-orange-50 px-2.5 py-1 rounded-full border border-orange-200">
                Complete Courier &amp; Parcel Services
              </span>
              <h2 className="text-xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                What We Deliver For You On Call &amp; WhatsApp
              </h2>
              <p className="text-xs sm:text-base text-slate-600">
                Call directly on{' '}
                <a
                  href={contact.phoneHref}
                  className="font-black text-base sm:text-xl text-brand-navy underline decoration-brand-orange decoration-2 underline-offset-4 tabular-nums"
                >
                  {contact.phoneDisplay}
                </a>{' '}
                for Same-Day City Courier, Urgent Documents &amp; Pan-India Parcel Delivery.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {siteConfig.services.map((service, idx) => (
                <ScrollReveal key={service.id} delayMs={(idx % 3) * 70}>
                  <div
                    className={`h-full bg-white rounded-2xl sm:rounded-3xl border overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group ${
                      service.featured
                        ? 'border-brand-orange/70 ring-2 ring-orange-100'
                        : 'border-slate-200/90 hover:border-orange-200'
                    }`}
                  >
                    <div>
                      {/* Service Image Header */}
                      <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          quality={80}
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-2.5 right-2.5 text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 sm:py-1 rounded-full bg-white/95 text-brand-navy shadow-sm">
                          {service.eta}
                        </span>
                        {service.featured && (
                          <span className="absolute top-2.5 left-2.5 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 sm:py-1 rounded-full bg-brand-orange text-white shadow-sm">
                            Most Popular
                          </span>
                        )}
                      </div>

                      {/* Service Body */}
                      <div className="p-4 sm:p-6 space-y-2.5 sm:space-y-3.5">
                        <div className="flex items-center gap-2.5 sm:gap-3">
                          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0">
                            <ServiceIcon name={service.iconName} />
                          </div>
                          <div>
                            <h3 className="text-base sm:text-lg font-extrabold text-brand-navy leading-tight">
                              {service.title}
                            </h3>
                            <p className="text-[11px] sm:text-xs font-bold text-brand-orange">{service.subtitle}</p>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{service.description}</p>

                        <ul className="space-y-1.5 pt-0.5">
                          {service.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Card Footer CTAs with Clear Big Number */}
                    <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-3 border-t border-slate-100 space-y-2">
                      <a
                        href={contact.phoneHref}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-brand-navy hover:bg-slate-800 text-white font-black text-sm sm:text-base tabular-nums transition-colors shadow-sm"
                      >
                        <Phone className="w-4 h-4 text-brand-orange shrink-0" />
                        <span>Call {contact.phoneDisplay}</span>
                      </a>
                      <a
                        href={buildWa(
                          `Hello ${siteConfig.brand.name}, I want to enquire about "${service.title}".`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs sm:text-sm transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>Request Pickup on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            SUPPORT DESK & OPERATIONS GALLERY
            ================================================================= */}
        <section className="py-6 sm:py-12 lg:py-16 bg-slate-50 border-y border-slate-200/80">
          <ScrollReveal className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <span className="inline-block text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  Our Team &amp; Dispatch Operations
                </span>
                <h2 className="text-xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                  Dedicated Pickup &amp; Parcel Dispatch Team
                </h2>
                <p className="text-xs sm:text-base text-slate-600">
                  Real people answering your calls, sealing fragile boxes with care, and
                  coordinating doorstep courier pickups every single day.
                </p>
              </div>
              <a
                href={contact.phoneHref}
                className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl sm:rounded-2xl bg-brand-navy hover:bg-slate-800 text-white font-black text-sm sm:text-lg shadow-md tabular-nums shrink-0 transition-transform hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange shrink-0" />
                <span>Call {contact.phoneDisplay}</span>
              </a>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {siteConfig.galleryImages.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all group"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      quality={80}
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-2.5 sm:p-4 space-y-0.5 sm:space-y-1">
                    <h3 className="text-xs sm:text-sm font-extrabold text-brand-navy leading-snug">{item.title}</h3>
                    <p className="text-[11px] sm:text-xs text-slate-600 leading-snug">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* =================================================================
            HOW IT WORKS (3 STEPS)
            ================================================================= */}
        <section id="how-it-works" className="scroll-mt-16 py-6 sm:py-12 lg:py-16 bg-white border-b border-slate-200/80">
          <ScrollReveal className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-1.5 sm:space-y-2.5">
              <span className="inline-block text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-brand-orange bg-orange-50 px-2.5 py-1 rounded-full border border-orange-200">
                Simple 3-Step Process
              </span>
              <h2 className="text-xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                How Call &amp; WhatsApp Courier Works
              </h2>
              <p className="text-xs sm:text-base text-slate-600">
                Call or WhatsApp{' '}
                <a
                  href={contact.phoneHref}
                  className="font-black text-base sm:text-xl text-brand-navy underline decoration-brand-orange decoration-2 underline-offset-4 tabular-nums"
                >
                  {contact.phoneDisplay}
                </a>{' '}
                and schedule your parcel pickup in minutes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6">
              {siteConfig.workflowSteps.map((item) => (
                <div
                  key={item.step}
                  className="bg-slate-50 rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-7 space-y-2 sm:space-y-3.5 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-3 md:block md:space-y-3">
                    <span className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-brand-navy text-white font-extrabold text-xs sm:text-sm shrink-0">
                      {item.step}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-brand-navy">{item.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* =================================================================
            WHY CHOOSE US & COVERAGE
            ================================================================= */}
        <section id="coverage" className="scroll-mt-16 py-6 sm:py-12 lg:py-16 bg-white">
          <ScrollReveal className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-start">
              {/* Left: Why Choose Us */}
              <div className="lg:col-span-7 space-y-3.5 sm:space-y-5">
                <div className="space-y-1">
                  <span className="inline-block text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-brand-orange">
                    Why Customers Trust Us
                  </span>
                  <h2 className="text-xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
                    Personal Care You Don&apos;t Get From Automated Apps
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {siteConfig.whyChooseUs.map((feature) => (
                    <div
                      key={feature.title}
                      className="p-3.5 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 hover:border-orange-200 transition-colors"
                    >
                      <div className="flex items-center gap-2 text-brand-navy font-extrabold text-xs sm:text-sm">
                        <Award className="w-4 h-4 text-brand-orange shrink-0" />
                        <span>{feature.title}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Courier Delivery Coverage Box */}
              <div className="lg:col-span-5 bg-brand-navy text-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-4 sm:space-y-5 shadow-xl">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-400">
                    <MapPin className="w-4 h-4" />
                    Delivery Coverage
                  </span>
                  <h3 className="text-lg sm:text-2xl font-extrabold">
                    Local Same-Day &amp; 18,000+ Pan-India Pin Codes
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Fast courier pickup and reliable parcel dispatch across local &amp; All-India networks.
                  </p>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm">
                  {siteConfig.coverageAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2 text-slate-100">
                      <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-slate-800 space-y-2.5">
                  <a
                    href={contact.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-brand-navy font-black text-base sm:text-lg tabular-nums transition-colors"
                  >
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange shrink-0" />
                    <span>Call {contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={buildWa(
                      `Hello ${siteConfig.brand.name}, please check courier serviceability and rate for my pin code.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Check Pin Code on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* =================================================================
            CUSTOMER REVIEWS SECTION
            ================================================================= */}
        <section id="reviews" className="scroll-mt-16 py-6 sm:py-12 lg:py-16 bg-slate-50 border-y border-slate-200/80">
          <ScrollReveal className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <span className="inline-block text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-brand-orange">
                  Verified Client Feedback
                </span>
                <h2 className="text-xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                  Customer Reviews &amp; Ratings
                </h2>
                <p className="text-xs sm:text-base text-slate-600">
                  Rated <strong className="text-brand-navy">4.9 out of 5</strong> by families and
                  businesses for fast Courier &amp; Parcel Delivery.
                </p>
              </div>

              <div className="self-start md:self-auto inline-flex items-center gap-3 bg-white border border-slate-200 rounded-xl sm:rounded-2xl px-3.5 py-2.5 shadow-sm shrink-0">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400" />
                  ))}
                </div>
                <div className="text-xs">
                  <span className="font-extrabold text-brand-navy block">4.9 / 5 Average</span>
                  <span className="text-[11px] text-slate-500">Based on 500+ deliveries</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
              {siteConfig.reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 p-4 sm:p-6 flex flex-col justify-between space-y-3 sm:space-y-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                              i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {review.serviceUsed}
                      </span>
                    </div>

                    <div className="relative">
                      <Quote className="w-4 h-4 text-slate-200 mb-0.5" />
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        &ldquo;{review.comment}&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-brand-navy text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-extrabold text-brand-navy">{review.name}</p>
                        <p className="text-[10px] sm:text-[11px] text-slate-500">
                          {review.role} • {review.city}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] sm:text-[11px] text-slate-400">{review.date}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Call Banner below Reviews */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
              <div className="text-center sm:text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                  Need Urgent Parcel Pickup?
                </p>
                <p className="text-sm sm:text-lg font-extrabold text-brand-navy">
                  Call our courier dispatch desk directly right now
                </p>
              </div>
              <a
                href={contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-navy hover:bg-slate-800 text-white font-black text-base sm:text-xl tabular-nums shadow transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5 text-brand-orange shrink-0" />
                <span>{contact.phoneDisplay}</span>
              </a>
            </div>
          </ScrollReveal>
        </section>

        {/* =================================================================
            FAQS SECTION
            ================================================================= */}
        <section className="py-6 sm:py-12 lg:py-16 bg-white">
          <ScrollReveal className="max-w-3xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-7">
            <div className="text-center space-y-1">
              <span className="inline-block text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-brand-orange">
                Common Questions
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>
            <FaqSection />
          </ScrollReveal>
        </section>

        {/* =================================================================
            DIRECT CONTACT CTA SECTION
            ================================================================= */}
        <section id="contact" className="scroll-mt-16 py-6 sm:py-12 lg:py-16 bg-brand-navy text-white">
          <ScrollReveal className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-brand-slate to-slate-900 border border-slate-700/80 rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 sm:space-y-4">
                  <span className="inline-block text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-brand-orange">
                    Instant Pickup &amp; Dispatch
                  </span>
                  <h2 className="text-xl sm:text-4xl font-extrabold tracking-tight">
                    Call or WhatsApp For Courier Pickup Right Now
                  </h2>
                  <p className="text-xs sm:text-base text-slate-300 leading-relaxed max-w-xl">
                    Sending urgent documents, fragile boxes, personal gifts, or business cartons?
                    Reach our courier dispatch desk directly.
                  </p>

                  {/* Huge Highlighted Phone Box */}
                  <a
                    href={contact.phoneHref}
                    className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/10 border border-orange-400/50 hover:bg-white/15 transition-colors"
                  >
                    <Phone className="w-6 h-6 sm:w-7 sm:h-7 text-brand-orange shrink-0" />
                    <div>
                      <span className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-orange-300">
                        Direct Call &amp; WhatsApp Number
                      </span>
                      <span className="block text-2xl sm:text-4xl font-black text-white tracking-wide tabular-nums">
                        {contact.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-slate-200">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>{contact.address}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>{contact.hours}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-brand-orange shrink-0" />
                      <a
                        href={`mailto:${contact.email}`}
                        className="hover:text-white underline-offset-2 hover:underline"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 gap-3">
                  <a
                    href={contact.phoneHref}
                    className="w-full py-4 px-5 rounded-2xl bg-white hover:bg-slate-100 text-brand-navy font-black text-lg sm:text-2xl flex items-center justify-center gap-2.5 shadow-lg transition-all hover:-translate-y-0.5 tabular-nums"
                  >
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-brand-orange shrink-0" />
                    <span>{contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={buildWa()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm sm:text-lg flex items-center justify-center gap-2.5 shadow-lg transition-all hover:-translate-y-0.5 tabular-nums"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>WhatsApp {contact.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      {/* =================================================================
          FOOTER (No Admin Link on Frontend)
          ================================================================= */}
      <footer className="bg-[#060B19] text-slate-400 border-t border-slate-800/80 py-5 sm:py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-center sm:text-left">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} <strong className="text-white">{siteConfig.brand.name}</strong>. All rights reserved.
            </p>
            <p>
              Courier Helpline:{' '}
              <a
                href={contact.phoneHref}
                className="text-white font-extrabold text-sm sm:text-base hover:text-brand-orange tabular-nums"
              >
                {contact.phoneDisplay}
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <a href="#courier-pickup" className="hover:text-white transition-colors">
              Courier Pickup
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#reviews" className="hover:text-white transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>

      <FloatingContactBar contact={contact} />
    </div>
  );
}
