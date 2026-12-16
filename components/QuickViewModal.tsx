'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, Heart, ShoppingBag, Check } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { CATALOG_IMAGES } from '@/lib/catalog-media';
import { calculateDiscountPercent, formatINR } from '@/lib/store-logic';

interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variant: string) => void;
}

export default function QuickViewModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>(
    () => product?.variants[0] ?? 'Standard'
  );
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const media = CATALOG_IMAGES[product.imageKey];
  const discount = calculateDiscountPercent(
    product.originalPrice,
    product.price
  );

  const handleAdd = () => {
    onAddToCart(product, selectedVariant || product.variants[0] || 'Standard');
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-50 bg-[#111111]/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl bg-[#F8F6F1] border border-[#111111]/15 shadow-2xl grid grid-cols-1 md:grid-cols-12 overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-10 w-10 h-10 bg-white/95 border border-[#111111]/12 inline-flex items-center justify-center text-[#111111] hover:text-[#B59A70] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image Column */}
        <div className="md:col-span-6 relative min-h-[280px] sm:min-h-[360px] bg-[#EDE5D8] overflow-hidden">
          <Image
            src={media.src}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            referrerPolicy="no-referrer"
            className={`object-cover ${product.imageFocusClass}`}
          />
        </div>

        {/* Details Column */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-white">
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#7A6443]">
              {product.categoryLabel} · {product.materialNote}
            </p>

            <h2
              id="quick-view-title"
              className="mt-2 font-serif text-2xl sm:text-3xl font-normal text-[#111111] leading-tight"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-3 tabular-nums">
              <span className="text-xl font-semibold text-[#111111]">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-sm text-[#252525]/55 line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                  <span className="text-xs font-medium text-[#7A6443]">
                    {discount}% off (Demo)
                  </span>
                </>
              )}
            </div>

            <p className="mt-4 text-sm leading-[1.7] text-[#252525]/85">
              {product.description}
            </p>

            {/* Variant Selector */}
            <div className="mt-6">
              <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#111111] mb-2.5">
                Select Option: <span className="text-[#7A6443]">{selectedVariant}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-3.5 py-2 text-xs font-medium border transition-colors ${
                      selectedVariant === variant
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-[#F8F6F1] text-[#252525] border-[#111111]/15 hover:border-[#111111]'
                    }`}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#111111]/10 flex items-center gap-3">
            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                addedFeedback
                  ? 'bg-[#B59A70] text-white'
                  : 'bg-[#111111] text-white hover:bg-[#252525]'
              }`}
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
                  <span>Add to Bag</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={
                isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'
              }
              aria-pressed={isWishlisted}
              className="w-12 h-12 border border-[#111111]/20 inline-flex items-center justify-center text-[#111111] hover:border-[#111111] transition-colors"
            >
              <Heart
                className={`w-4 h-4 ${
                  isWishlisted ? 'fill-[#B59A70] text-[#B59A70]' : ''
                }`}
                strokeWidth={1.6}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
