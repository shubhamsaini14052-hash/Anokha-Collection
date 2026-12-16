'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Search, X, ArrowRight } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { CATALOG_IMAGES } from '@/lib/catalog-media';
import { formatINR } from '@/lib/store-logic';

interface SearchModalProps {
  isOpen: boolean;
  query: string;
  results: Product[];
  onQueryChange: (value: string) => void;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onApplyToShop: () => void;
}

export default function SearchModal({
  isOpen,
  query,
  results,
  onQueryChange,
  onClose,
  onSelectProduct,
  onApplyToShop,
}: SearchModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Anokha Collection catalogue"
      className="fixed inset-0 z-50 bg-[#111111]/45 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-20 px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-[#F8F6F1] border border-[#111111]/15 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 bg-white border-b border-[#111111]/10">
          <Search className="w-4 h-4 text-[#7A6443] shrink-0" />
          <label htmlFor="catalogue-search-input" className="sr-only">
            Search products
          </label>
          <input
            ref={inputRef}
            id="catalogue-search-input"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search stitched saree, unstitched suit, semi-stitched, summer, winter..."
            className="flex-1 bg-transparent text-sm text-[#111111] placeholder:text-[#252525]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 inline-flex items-center justify-center text-[#111111] hover:text-[#B59A70] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-5">
          <div className="flex items-center justify-between text-xs text-[#252525]/70 mb-4">
            <span>
              {query.trim()
                ? `${results.length} matching demo item${results.length === 1 ? '' : 's'}`
                : 'Popular Sarees & Suits'}
            </span>
            {query.trim() && results.length > 0 && (
              <button
                type="button"
                onClick={onApplyToShop}
                className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] font-medium text-[#111111] hover:text-[#B59A70]"
              >
                <span>Filter in Catalogue</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <div className="divide-y divide-[#111111]/8">
              {results.slice(0, 6).map((item) => {
                const media = CATALOG_IMAGES[item.imageKey];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="w-full py-3 flex items-center gap-4 text-left hover:bg-[#EDE5D8]/50 px-2 transition-colors"
                  >
                    <div className="relative w-16 h-12 bg-[#EDE5D8] shrink-0 overflow-hidden">
                      <Image
                        src={media.src}
                        alt={item.name}
                        fill
                        sizes="64px"
                        referrerPolicy="no-referrer"
                        className={`object-cover ${item.imageFocusClass}`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.1em] text-[#7A6443]">
                        {item.categoryLabel}
                      </p>
                      <p className="font-serif text-lg text-[#111111] truncate">
                        {item.name}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-[#111111] tabular-nums shrink-0">
                      {formatINR(item.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-[#252525]/75">
              No items matched &ldquo;{query}&rdquo;. Try searching for saree,
              stitched suit, unstitched, semi-stitched, summer, or winter.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
