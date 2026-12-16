'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { validateNewsletterEmail } from '@/lib/store-logic';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateNewsletterEmail(email);
    if (!result.valid) {
      setError(result.error ?? 'Please enter a valid email address.');
      setSubmittedEmail(null);
      return;
    }
    setError(null);
    setSubmittedEmail(email.trim());
    setEmail('');
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="py-16 sm:py-24 px-6 sm:px-8 lg:px-12 bg-[#EDE5D8] border-y border-[#111111]/10"
    >
      <div className="max-w-[780px] mx-auto text-center">
        <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A6443] font-medium mb-3">
          Journal & Seasonal Notes · Frontend Demo Form
        </p>

        <h2
          id="newsletter-heading"
          className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-normal text-[#111111]"
        >
          Stay Inspired. Stay Updated.
        </h2>

        <p className="mt-4 text-[15px] sm:text-base leading-[1.65] text-[#252525] max-w-xl mx-auto">
          Subscribe to receive updates about new collections, exclusive offers
          and shopping inspiration.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 max-w-lg mx-auto"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Enter your email address"
              aria-invalid={error ? 'true' : 'false'}
              aria-describedby={error ? 'newsletter-error' : undefined}
              className="flex-1 bg-white border border-[#111111]/20 px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#252525]/50 focus:outline-none focus:border-[#111111] focus:ring-1 focus:ring-[#B59A70]"
            />

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#111111] text-white px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#252525] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70]"
            >
              <span>Subscribe</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          </div>

          {error && (
            <p
              id="newsletter-error"
              role="alert"
              className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#8B261D]"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{error}</span>
            </p>
          )}

          {submittedEmail && (
            <div
              role="status"
              className="mt-4 p-4 bg-[#F8F6F1] border border-[#B59A70]/60 text-left text-xs text-[#252525] flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-[#7A6443] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#111111]">
                  Demo Subscription Preview Confirmed ({submittedEmail})
                </p>
                <p className="mt-1 text-[#252525]/80">
                  Validation succeeded locally. In a live deployment, this form
                  would connect to your email service.
                </p>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
