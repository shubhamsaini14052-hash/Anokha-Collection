'use client';

import React from 'react';
import { ArrowUp, Phone, MapPin, Clock } from 'lucide-react';
import type { SupportTopic } from '@/lib/catalog';

interface FooterProps {
  onOpenSupportTopic: (topicKey: keyof Record<string, SupportTopic>) => void;
  onShowNotice: (title: string, body: string) => void;
}

export default function Footer({
  onOpenSupportTopic,
  onShowNotice,
}: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] text-[#F8F6F1] pt-16 pb-10 px-6 sm:px-8 lg:px-12">
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <p className="font-serif text-2xl tracking-[0.18em] uppercase text-white">
              ANOKHA COLLECTION
            </p>
            <p className="mt-4 text-sm leading-[1.7] text-[#F8F6F1]/75 max-w-sm">
              Women&apos;s clothing store in Kanker Khera, Meerut offering
              stitched &amp; unstitched sarees, stitched, unstitched, and
              semi-stitched suits across summer and winter collections.
            </p>

            {/* Social Media (Facebook & Pinterest placeholders only — no Instagram or Website URL) */}
            <div className="mt-6 flex items-center gap-5 text-xs tracking-[0.14em] uppercase text-[#B59A70]">
              <button
                type="button"
                onClick={() =>
                  onShowNotice(
                    'Facebook (Demo Link)',
                    'Placeholder social destination for Anokha Collection. Connect your official Facebook page when ready.'
                  )
                }
                className="hover:text-white transition-colors"
              >
                Facebook
              </button>
              <button
                type="button"
                onClick={() =>
                  onShowNotice(
                    'Pinterest (Demo Link)',
                    'Placeholder social destination for Anokha Collection. Connect your official Pinterest lookbooks when ready.'
                  )
                }
                className="hover:text-white transition-colors"
              >
                Pinterest
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#B59A70] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F6F1]/80">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#shop" className="hover:text-white transition-colors">
                  Shop
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#B59A70] mb-4">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F6F1]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSupportTopic('faqs')}
                  className="hover:text-white transition-colors text-left"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSupportTopic('shipping')}
                  className="hover:text-white transition-colors text-left"
                >
                  Shipping Information
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSupportTopic('returns')}
                  className="hover:text-white transition-colors text-left"
                >
                  Returns & Exchanges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSupportTopic('privacy')}
                  className="hover:text-white transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#B59A70] mb-4">
              Contact Details
            </h3>
            <ul className="space-y-3 text-sm text-[#F8F6F1]/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#B59A70] shrink-0 mt-0.5" />
                <a
                  href="tel:+916399975511"
                  className="tabular-nums hover:text-white transition-colors"
                >
                  +91 63999 75511
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B59A70] shrink-0 mt-0.5" />
                <span>Kanker Khera, Meerut</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#B59A70] shrink-0 mt-0.5" />
                <span>Open 24 Hours (Monday – Sunday)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Utility Row */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-[#F8F6F1]/65">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>
              © {new Date().getFullYear()} ANOKHA COLLECTION. All rights reserved.
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Payment Placeholders (Demo Only): UPI / Cards / Net Banking
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 border border-white/20 px-4 py-2 text-[11px] tracking-[0.14em] uppercase text-[#F8F6F1] hover:border-[#B59A70] hover:text-[#B59A70] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
