'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Eye, Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { CATALOG_IMAGES } from '@/lib/catalog-media';
import { formatINR } from '@/lib/store-logic';

interface NewArrivalsProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function NewArrivals({
  products,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}: NewArrivalsProps) {
  return (
    <section
      id="new-arrivals"
      className="py-16 sm:py-24 px-6 sm:px-8 lg:px-12 bg-[#EDE5D8]/55 border-y border-[#111111]/8"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A6443] font-medium mb-2">
              Seasonal Edit · Demo Showcase
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-normal text-[#111111]">
              Fresh Finds, Just Arrived
            </h2>
          </div>

          <a
            href="#shop"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#111111] hover:text-[#B59A70] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {products.map((product) => {
            const media = CATALOG_IMAGES[product.imageKey];
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="group bg-white border border-[#111111]/8 flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full bg-[#F8F6F1] overflow-hidden">
                  <Image
                    src={media.src}
                    alt={product.name}
                    fill
                    quality={75}
                    placeholder="blur"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    referrerPolicy="no-referrer"
                    className={`object-cover ${product.imageFocusClass} transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                  <span className="absolute top-3 left-3 bg-[#F8F6F1] text-[#111111] border border-[#111111]/15 text-[10px] font-medium tracking-[0.12em] uppercase px-2.5 py-1">
                    New Arrival
                  </span>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={
                      isWishlisted
                        ? `Remove ${product.name} from wishlist`
                        : `Add ${product.name} to wishlist`
                    }
                    aria-pressed={isWishlisted}
                    className="absolute top-3 right-3 w-10 h-10 bg-white/92 border border-[#111111]/10 inline-flex items-center justify-center text-[#111111] hover:text-[#B59A70] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70]"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isWishlisted ? 'fill-[#B59A70] text-[#B59A70]' : ''
                      }`}
                      strokeWidth={1.6}
                    />
                  </button>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-[11px] tracking-[0.12em] uppercase text-[#7A6443]">
                      {product.categoryLabel}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[20px] leading-[1.25] font-medium text-[#111111]">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-[15px] font-semibold text-[#111111] tabular-nums">
                      {formatINR(product.price)}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#111111]/8 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-[#111111]/20 text-[11px] font-medium tracking-[0.1em] uppercase text-[#252525] hover:border-[#111111] hover:text-[#111111] transition-colors whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>Quick View</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#111111] text-white text-[11px] font-medium tracking-[0.1em] uppercase hover:bg-[#252525] transition-colors whitespace-nowrap"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>Add to Bag</span>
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
