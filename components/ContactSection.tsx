import React from 'react';
import { Phone, MapPin, Clock, Store } from 'lucide-react';

const WEEKLY_HOURS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24 px-6 sm:px-8 lg:px-12 bg-[#F8F6F1]"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A6443] font-medium mb-2">
              Visit & Connect · Anokha Collection
            </p>
            <h2
              id="contact-heading"
              className="font-serif text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-normal text-[#111111]"
            >
              Boutique & Contact Details
            </h2>
          </div>
          <p className="text-sm text-[#252525]/80 max-w-md">
            Reach out directly by phone or visit our Kanker Khera, Meerut
            boutique for stitched, unstitched, and semi-stitched sarees and
            suits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Phone & Store Type */}
          <div className="bg-white border border-[#111111]/10 p-7 flex flex-col justify-between">
            <div>
              <span className="w-10 h-10 bg-[#EDE5D8]/70 border border-[#111111]/10 inline-flex items-center justify-center mb-5">
                <Phone className="w-4 h-4 text-[#7A6443]" strokeWidth={1.6} />
              </span>
              <h3 className="font-serif text-2xl font-normal text-[#111111]">
                Direct Phone
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-[#252525]/80">
                Call for inquiries on stitched, unstitched, and semi-stitched
                suits or saree collections.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#111111]/10">
              <a
                href="tel:+916399975511"
                className="text-base font-semibold text-[#111111] hover:text-[#B59A70] transition-colors tabular-nums"
              >
                +91 63999 75511
              </a>
            </div>
          </div>

          {/* Location & Category */}
          <div className="bg-white border border-[#111111]/10 p-7 flex flex-col justify-between">
            <div>
              <span className="w-10 h-10 bg-[#EDE5D8]/70 border border-[#111111]/10 inline-flex items-center justify-center mb-5">
                <MapPin className="w-4 h-4 text-[#7A6443]" strokeWidth={1.6} />
              </span>
              <h3 className="font-serif text-2xl font-normal text-[#111111]">
                Boutique Address
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-[#252525]/80">
                Kanker Khera, Meerut
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#111111]/10 flex items-center gap-2 text-xs tracking-[0.08em] uppercase text-[#7A6443] font-medium">
              <Store className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
              <span>Shopping & Retail · Women&apos;s Clothing Store</span>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="bg-white border border-[#111111]/10 p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="w-10 h-10 bg-[#EDE5D8]/70 border border-[#111111]/10 inline-flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[#7A6443]" strokeWidth={1.6} />
                </span>
                <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#7A6443]">
                  Open 24 Hours
                </span>
              </div>

              <h3 className="font-serif text-2xl font-normal text-[#111111]">
                Store Hours
              </h3>

              <ul className="mt-3 space-y-1.5 text-xs text-[#252525]">
                {WEEKLY_HOURS.map((day) => (
                  <li
                    key={day}
                    className="flex items-center justify-between py-0.5 border-b border-[#111111]/5 last:border-b-0"
                  >
                    <span className="text-[#252525]/80">{day}</span>
                    <span className="font-medium text-[#111111]">
                      Open 24 hours
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
