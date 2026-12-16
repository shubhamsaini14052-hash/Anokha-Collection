'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { CATALOG_IMAGES } from '@/lib/catalog-media';

interface BrandIntroProps {
  onOpenStory: () => void;
}

export default function BrandIntro({ onOpenStory }: BrandIntroProps) {
  const storyMedia = CATALOG_IMAGES.atelier;

  return (
    <section
      id="story"
      className="py-16 sm:py-24 px-6 sm:px-8 lg:px-12 bg-[#F8F6F1]"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        {/* Editorial Image Column */}
        <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] bg-[#EDE5D8] overflow-hidden">
          <Image
            src={storyMedia.src}
            alt={storyMedia.alt}
            fill
            quality={75}
            placeholder="blur"
            sizes="(max-width: 1024px) 100vw, 50vw"
            referrerPolicy="no-referrer"
            className="object-cover object-center lg:h-full"
          />
        </div>

        {/* Editorial Copy Column */}
        <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
          <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A6443] font-medium mb-3">
            Shopping & Retail · Women&apos;s Clothing Store
          </p>

          <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] font-normal text-[#111111] text-balance">
            More Than Just a Collection.
          </h2>

          <div className="w-12 h-px bg-[#B59A70] my-6" aria-hidden="true" />

          <p className="text-[15px] sm:text-base leading-[1.75] text-[#252525] max-w-prose">
            At Anokha Collection, we believe that every choice reflects your
            individuality. Located in Kanker Khera, Meerut, our women&apos;s
            clothing store brings together style, quality, and everyday elegance
            under one roof.
          </p>

          <p className="mt-4 text-[14px] leading-[1.7] text-[#252525]/85 max-w-prose">
            Discover our curated range of stitched and unstitched sarees,
            stitched suits, unstitched suits, and semi-stitched suits—thoughtfully
            stocked across both summer and winter collections.
          </p>

          {/* Store Highlights */}
          <dl className="mt-6 pt-5 border-t border-[#111111]/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <dt className="uppercase tracking-[0.12em] text-[#7A6443] font-medium">
                Collections Available
              </dt>
              <dd className="mt-1 text-sm text-[#111111]">
                Sarees & Suits · Summer & Winter Edits
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.12em] text-[#7A6443] font-medium">
                Boutique Location & Hours
              </dt>
              <dd className="mt-1 text-sm text-[#111111]">
                Kanker Khera, Meerut · Open 24 Hours
              </dd>
            </div>
          </dl>

          <div className="mt-8">
            <button
              type="button"
              onClick={onOpenStory}
              className="inline-flex items-center gap-2.5 border border-[#111111] text-[#111111] px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#111111] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70]"
            >
              <span>DISCOVER OUR STORY</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
