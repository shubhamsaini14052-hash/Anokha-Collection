'use client';

import React from 'react';
import { X } from 'lucide-react';
import {
  COLLECTIONS,
  type CategorySlug,
  type Product,
} from '@/lib/catalog';
import ProductCard from './ProductCard';

interface FeaturedProductsProps {
  products: Product[];
  activeCategory: CategorySlug;
  bestSellersOnly: boolean;
  searchQuery: string;
  wishlistIds: string[];
  onSelectFilter: (category: CategorySlug, bestSellers?: boolean) => void;
  onClearSearch: () => void;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function FeaturedProducts({
  products,
  activeCategory,
  bestSellersOnly,
  searchQuery,
  wishlistIds,
  onSelectFilter,
  onClearSearch,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}: FeaturedProductsProps) {
  return (
    <section
      id="shop"
      className="py-16 sm:py-24 px-6 sm:px-8 lg:px-12 bg-[#F8F6F1]"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A6443] font-medium mb-2">
              Featured Catalogue · Illustrative Demo Pricing in INR
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-normal text-[#111111]">
              Curated Just for You
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter featured products"
            className="flex flex-wrap items-center gap-1.5 bg-[#EDE5D8]/70 p-1.5 border border-[#111111]/8"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all' && !bestSellersOnly}
              onClick={() => onSelectFilter('all', false)}
              className={`px-3.5 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'all' && !bestSellersOnly
                  ? 'bg-[#111111] text-white'
                  : 'text-[#252525] hover:text-[#111111] hover:bg-white/60'
              }`}
            >
              All ({8})
            </button>

            {COLLECTIONS.map((col) => {
              const selected = activeCategory === col.id && !bestSellersOnly;
              return (
                <button
                  key={col.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectFilter(col.id, false)}
                  className={`px-3.5 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-[#111111] text-white'
                      : 'text-[#252525] hover:text-[#111111] hover:bg-white/60'
                  }`}
                >
                  {col.name.replace('Handcrafted ', '').replace('Artisanal ', '').replace('Curated ', '')}
                </button>
              );
            })}

            <button
              type="button"
              role="tab"
              aria-selected={bestSellersOnly}
              onClick={() => onSelectFilter('all', true)}
              className={`px-3.5 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                bestSellersOnly
                  ? 'bg-[#B59A70] text-white'
                  : 'text-[#252525] hover:text-[#111111] hover:bg-white/60'
              }`}
            >
              Best Sellers
            </button>
          </div>
        </div>

        {/* Active Search Banner (when filtering by search query) */}
        {searchQuery.trim().length > 0 && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#EDE5D8]/60 border border-[#111111]/10 text-sm text-[#252525]">
            <span>
              Showing{' '}
              <strong className="font-semibold text-[#111111] tabular-nums">
                {products.length}
              </strong>{' '}
              result{products.length === 1 ? '' : 's'} matching &ldquo;
              <span className="font-medium text-[#111111]">{searchQuery}</span>
              &rdquo;
            </span>
            <button
              type="button"
              onClick={onClearSearch}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] font-medium text-[#111111] hover:text-[#B59A70] transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear Search</span>
            </button>
          </div>
        )}

        {/* Product Grid */}
        {products.length > 0 ? (
          <div
            data-testid="featured-products-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7"
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 px-6 text-center bg-white border border-[#111111]/10">
            <p className="font-serif text-2xl text-[#111111]">
              No matching pieces found
            </p>
            <p className="mt-2 text-sm text-[#252525]/80">
              Try clearing your active filter or search keyword to view the full
              curated catalogue.
            </p>
            <button
              type="button"
              onClick={() => {
                onClearSearch();
                onSelectFilter('all', false);
              }}
              className="mt-6 bg-[#111111] text-white px-6 py-3 text-xs tracking-[0.14em] uppercase hover:bg-[#252525] transition-colors"
            >
              View All Curated Pieces
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
