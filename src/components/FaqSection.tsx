'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-2.5 sm:space-y-3">
      {siteConfig.faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className={`rounded-2xl border transition-all ${
              isOpen
                ? 'border-brand-orange/50 bg-orange-50/30 shadow-sm'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-4 py-3 sm:px-5 sm:py-4 flex items-center justify-between gap-3 text-left"
            >
              <span className="font-bold text-xs sm:text-base text-brand-navy leading-snug">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 sm:w-5 sm:h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-brand-orange' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-4 pb-3 sm:px-5 sm:pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
