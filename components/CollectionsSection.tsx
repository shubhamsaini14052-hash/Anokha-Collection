'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, type CategorySlug } from '@/lib/catalog';
import { CATALOG_IMAGES } from '@/lib/catalog-media';

interface CollectionsSectionProps {
  onExploreCategory: (category: CategorySlug) => void;
}

export default function CollectionsSection({
  onExploreCategory,
}: CollectionsSectionProps) {
  return (
    <section
      id="collections"
      className="py-16 sm:py-24 px-6 sm:px-8 lg:px-12 bg-[#EDE5D8]/55 border-y border-[#111111]/8"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A6443] font-medium mb-2">
              Curated Categories · Illustrative Demo Content
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-normal text-[#111111]">
              Explore Our Collections
            </h2>
          </div>
          <p className="text-sm text-[#252525]/80 max-w-md">
            Select a collection below to filter the featured catalogue. Sample
            categories shown for storefront demonstration.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {COLLECTIONS.map((category) => {
            const media = CATALOG_IMAGES[category.imageKey];
            return (
              <article
                key={category.id}
                className="group bg-white border border-[#111111]/8 flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full bg-[#EDE5D8] overflow-hidden">
                  <Image
                    src={media.src}
                    alt={`${category.name} — ${media.alt}`}
                    fill
                    quality={75}
                    placeholder="blur"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    referrerPolicy="no-referrer"
                    className={`object-cover ${category.cropClass} transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-[11px] tracking-[0.14em] uppercase text-[#7A6443] mb-1.5">
                      {category.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl font-normal text-[#111111]">
                      {category.name}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#252525]/85">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#111111]/8">
                    <button
                      type="button"
                      onClick={() => onExploreCategory(category.id)}
                      className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#111111] hover:text-[#B59A70] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70]"
                    >
                      <span>Explore Collection</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        strokeWidth={1.75}
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
