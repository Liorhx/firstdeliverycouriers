import React from 'react';
import Image from 'next/image';
import {
  Phone,
  MessageCircle,
  BedDouble,
  Bus,
  Plane,
  Ticket,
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
import { siteConfig, buildWhatsAppUrl, ServiceItem } from '@/data/siteConfig';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'bed':
      return <BedDouble className="w-5 h-5 text-brand-orange" />;
    case 'bus':
      return <Bus className="w-5 h-5 text-brand-orange" />;
    case 'plane':
      return <Plane className="w-5 h-5 text-brand-orange" />;
    case 'ticket':
      return <Ticket className="w-5 h-5 text-brand-orange" />;
    case 'headphones':
      return <Headphones className="w-5 h-5 text-brand-orange" />;
    default:
      return <Truck className="w-5 h-5 text-brand-orange" />;
  }
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col pb-16 md:pb-0">
      <Navbar />

      <main className="flex-1">
        {/* =================================================================
            HERO SECTION
            ================================================================= */}
        <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-brand-slate to-[#0F172A] text-white">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Hero Left Content */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-bold text-orange-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Lodge • Bus • Airport • Tickets &amp; Express Courier</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-extrabold tracking-tight leading-[1.12]">
                  Lodge, Bus, Airport &amp;{' '}
                  <span className="text-brand-orange">Ticket Bookings</span>{' '}
                  Plus Express Courier.
                </h1>

                <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                  One direct call or WhatsApp message for verified{' '}
                  <strong className="text-white">Lodge &amp; Room Stays</strong>,{' '}
                  <strong className="text-white">AC/Volvo Bus Seats</strong>,{' '}
                  <strong className="text-white">Airport &amp; Flight Bookings</strong>,{' '}
                  <strong className="text-white">Train/Travel Tickets</strong>, and{' '}
                  <strong className="text-white">Fast Doorstep Courier</strong>.
                </p>

                {/* Primary Hero Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-emerald-950/30 transition-all active:scale-[0.98]"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Book on WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-white hover:bg-slate-100 text-brand-navy font-extrabold text-sm sm:text-base shadow-xl transition-all active:scale-[0.98]"
                  >
                    <Phone className="w-5 h-5 text-brand-orange" />
                    <span>Call {siteConfig.contact.phoneDisplay}</span>
                  </a>
                </div>

                {/* Quick Trust Bullets */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 text-xs sm:text-sm text-slate-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Instant Lodge Booking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Confirmed E-Tickets</span>
                  </div>
                  <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Same-Day Courier Pickup</span>
                  </div>
                </div>
              </div>

              {/* Hero Right Quick Booking Card */}
              <div className="lg:col-span-5">
                <QuickBookingForm />
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            STATS TRUST BAR
            ================================================================= */}
        <section className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {siteConfig.stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            FEATURED LODGE BOOKING SPOTLIGHT (IMPORTANT)
            ================================================================= */}
        <section id="lodge-booking" className="py-16 sm:py-20 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-orange-50/70 via-white to-slate-50 rounded-3xl border border-orange-200/80 p-6 sm:p-10 shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Lodge Feature Image */}
                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                    <Image
                      src={siteConfig.lodgeSpotlight.image}
                      alt="Lodge and Stay Booking Lounge Reception"
                      fill
                      priority
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-brand-navy/90 backdrop-blur-sm text-white text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow">
                      <BedDouble className="w-3.5 h-3.5 text-brand-orange" />
                      <span>Verified Lodge Partner Desk</span>
                    </div>
                  </div>
                </div>

                {/* Lodge Feature Details */}
                <div className="lg:col-span-6 space-y-5">
                  <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-brand-orange bg-orange-100/80 px-3 py-1 rounded-full border border-orange-200">
                    {siteConfig.lodgeSpotlight.badge}
                  </span>

                  <div className="space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
                      {siteConfig.lodgeSpotlight.title}
                    </h2>
                    <p className="text-sm font-bold text-slate-700">
                      {siteConfig.lodgeSpotlight.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {siteConfig.lodgeSpotlight.description}
                  </p>

                  <ul className="space-y-2.5">
                    {siteConfig.lodgeSpotlight.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-semibold text-slate-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${siteConfig.brand.name}! I want to book a Lodge Room. Please share available rooms and tariff.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Book Lodge on WhatsApp</span>
                    </a>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-brand-navy hover:bg-slate-800 text-white font-extrabold text-sm shadow-md transition-all"
                    >
                      <Phone className="w-4 h-4 text-brand-orange" />
                      <span>Lodge Booking Call</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            ALL BOOKING & COURIER SERVICES
            ================================================================= */}
        <section id="services" className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-orange bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                Complete Booking &amp; Delivery Services
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                What We Handle For You On Call &amp; WhatsApp
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Lodge stays, bus tickets, airport bookings, travel tickets, and doorstep parcel
                deliveries—managed directly by our experienced desk.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {siteConfig.services.map((service) => (
                <div
                  key={service.id}
                  className={`bg-white rounded-3xl border overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all ${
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
                        className="object-cover"
                      />
                      <span className="absolute top-3 right-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/95 text-brand-navy shadow-sm">
                        {service.eta}
                      </span>
                      {service.featured && (
                        <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-orange text-white shadow-sm">
                          Most Popular
                        </span>
                      )}
                    </div>

                    {/* Service Body */}
                    <div className="p-6 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0">
                          <ServiceIcon name={service.iconName} />
                        </div>
                        <div>
                          <h3 className="text-lg font-extrabold text-brand-navy leading-tight">
                            {service.title}
                          </h3>
                          <p className="text-xs font-bold text-brand-orange">{service.subtitle}</p>
                        </div>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>

                      <ul className="space-y-2 pt-1">
                        {service.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Footer CTAs */}
                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center gap-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${siteConfig.brand.name}, I want to enquire about "${service.title}".`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Book on WhatsApp</span>
                    </a>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-brand-navy hover:bg-slate-800 text-white font-bold text-xs transition-colors"
                      title="Call Now"
                    >
                      <Phone className="w-3.5 h-3.5 text-brand-orange" />
                      <span>Call</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            SUPPORT DESK & OPERATIONS GALLERY
            ================================================================= */}
        <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  Our Team &amp; Operations
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                  Dedicated Booking Desk &amp; Delivery Team
                </h2>
                <p className="text-sm sm:text-base text-slate-600">
                  Real people answering your calls, checking live seat and room availability, and
                  coordinating doorstep pickups every single day.
                </p>
              </div>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-brand-navy hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-sm shrink-0"
              >
                <Phone className="w-4 h-4 text-brand-orange" />
                <span>Speak With Our Desk</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {siteConfig.galleryImages.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image src={item.src} alt={item.title} fill className="object-cover" />
                  </div>
                  <div className="p-4 space-y-1">
                    <h3 className="text-sm font-extrabold text-brand-navy">{item.title}</h3>
                    <p className="text-xs text-slate-600">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            HOW IT WORKS (3 STEPS)
            ================================================================= */}
        <section id="how-it-works" className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-orange bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                Simple 3-Step Process
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                How Call &amp; WhatsApp Booking Works
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                No confusing portals—just tell us what you need and get instant confirmation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {siteConfig.workflowSteps.map((item) => (
                <div
                  key={item.step}
                  className="bg-slate-50 rounded-3xl border border-slate-200 p-7 space-y-4 shadow-sm"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-brand-navy text-white font-extrabold text-sm">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-extrabold text-brand-navy">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            WHY CHOOSE US & COVERAGE
            ================================================================= */}
        <section id="coverage" className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left: Why Choose Us */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-orange">
                    Why Customers Trust Us
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
                    Personal Care You Don&apos;t Get From Automated Apps
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {siteConfig.whyChooseUs.map((feature) => (
                    <div
                      key={feature.title}
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2"
                    >
                      <div className="flex items-center gap-2 text-brand-navy font-extrabold text-sm">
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

              {/* Right: Delivery & Booking Coverage Box */}
              <div className="lg:col-span-5 bg-brand-navy text-white rounded-3xl p-7 sm:p-8 space-y-6 shadow-xl">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                    <MapPin className="w-4 h-4" />
                    Routes &amp; Coverage
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold">
                    All Major Stays, Travel Routes &amp; Parcel Pin Codes
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Quick bookings and courier dispatch across local &amp; All-India networks.
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm">
                  {siteConfig.coverageAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2.5 text-slate-100">
                      <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 border-t border-slate-800 flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${siteConfig.brand.name}, please confirm availability for my booking / pin code.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Check Availability on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            CUSTOMER REVIEWS SECTION
            ================================================================= */}
        <section id="reviews" className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-orange">
                  Verified Client Feedback
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                  Customer Reviews &amp; Ratings
                </h2>
                <p className="text-sm sm:text-base text-slate-600">
                  Rated <strong className="text-brand-navy">4.9 out of 5</strong> by travelers and
                  businesses for Lodge, Bus, Airport, Ticket bookings &amp; Couriers.
                </p>
              </div>

              <div className="inline-flex items-center gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm shrink-0">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <div className="text-xs">
                  <span className="font-extrabold text-brand-navy block">4.9 / 5 Average</span>
                  <span className="text-slate-500">Based on 500+ bookings</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {siteConfig.reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-3xl border border-slate-200/90 p-6 flex flex-col justify-between space-y-5 shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {review.serviceUsed}
                      </span>
                    </div>

                    <div className="relative">
                      <Quote className="w-5 h-5 text-slate-200 mb-1" />
                      <p className="text-sm text-slate-700 leading-relaxed">
                        &ldquo;{review.comment}&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-brand-navy text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-brand-navy">{review.name}</p>
                        <p className="text-[11px] text-slate-500">
                          {review.role} • {review.city}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] text-slate-400">{review.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            FAQS SECTION
            ================================================================= */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-orange">
                Common Questions
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>
            <FaqSection />
          </div>
        </section>

        {/* =================================================================
            DIRECT CONTACT CTA SECTION
            ================================================================= */}
        <section id="contact" className="py-16 sm:py-20 bg-brand-navy text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-brand-slate to-slate-900 border border-slate-700/80 rounded-3xl p-8 sm:p-12 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-orange">
                    Instant Booking &amp; Support
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                    Call or WhatsApp For Any Booking Right Now
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                    Need a lodge room, bus seat, airport transfer/flight ticket, travel ticket, or
                    urgent courier pickup? Reach our booking desk directly.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-slate-200">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>{siteConfig.contact.address}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>{siteConfig.contact.hours}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-brand-orange shrink-0" />
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="hover:text-white underline-offset-2 hover:underline"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-3.5">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="w-full py-4 px-6 rounded-2xl bg-white hover:bg-slate-100 text-brand-navy font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg transition-all"
                  >
                    <Phone className="w-5 h-5 text-brand-orange" />
                    <span>Call {siteConfig.contact.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =================================================================
          FOOTER
          ================================================================= */}
      <footer className="bg-[#060B19] text-slate-400 border-t border-slate-800/80 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>
            © {new Date().getFullYear()} <strong className="text-white">{siteConfig.brand.name}</strong>. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#lodge-booking" className="hover:text-white transition-colors">
              Lodge Booking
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

      <FloatingContactBar />
    </div>
  );
}
