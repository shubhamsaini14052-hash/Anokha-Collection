import React from 'react';
import { TESTIMONIALS } from '@/lib/catalog';

export default function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="py-16 sm:py-24 px-6 sm:px-8 lg:px-12 bg-white border-t border-[#111111]/8"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A6443] font-medium mb-2">
              Illustrative Demo Testimonials · Sample Preview Only
            </p>
            <h2
              id="testimonials-heading"
              className="font-serif text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-normal text-[#111111]"
            >
              What Our Customers Say
            </h2>
          </div>
          <p className="text-xs text-[#252525]/70 max-w-sm">
            The cards below show illustrative sample feedback to demonstrate
            testimonial layout and typography.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="bg-[#F8F6F1] border border-[#111111]/10 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#7A6443] mb-4">
                  {item.demoLabel}
                </p>
                <blockquote className="font-serif text-[21px] leading-[1.45] text-[#111111] italic">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 pt-4 border-t border-[#111111]/10 flex items-center justify-between gap-2 text-xs text-[#252525]">
                <div>
                  <span className="font-semibold text-[#111111]">
                    {item.authorName}
                  </span>
                  <span className="mx-1.5 text-[#7A6443]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#252525]/75">{item.city}</span>
                </div>
                <span className="text-[11px] text-[#7A6443]">
                  {item.collectionPurchased}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
