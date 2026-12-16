'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { CATALOG_IMAGES } from '@/lib/catalog-media';
import { calculateDiscountPercent, formatINR } from '@/lib/store-logic';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const media = CATALOG_IMAGES[product.imageKey];
  const discount = calculateDiscountPercent(
    product.originalPrice,
    product.price
  );

  const handleAdd = () => {
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      data-testid={`product-card-${product.id}`}
      className="group bg-white border border-[#111111]/8 flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      {/* Image Frame */}
      <div className="relative aspect-[4/3] w-full bg-[#EDE5D8] overflow-hidden">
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

        {/* Single Subtle Editorial Marker (Discount or New Arrival, max 1) */}
        {discount > 0 ? (
          <span className="absolute top-3 left-3 bg-[#111111] text-white text-[10px] font-medium tracking-[0.12em] uppercase px-2.5 py-1 tabular-nums">
            Save {discount}%
          </span>
        ) : product.isNewArrival ? (
          <span className="absolute top-3 left-3 bg-[#F8F6F1] text-[#111111] border border-[#111111]/15 text-[10px] font-medium tracking-[0.12em] uppercase px-2.5 py-1">
            New Arrival
          </span>
        ) : null}

        {/* Wishlist Toggle Button */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          className="absolute top-3 right-3 w-10 h-10 bg-white/92 backdrop-blur-xs border border-[#111111]/10 inline-flex items-center justify-center text-[#111111] hover:text-[#B59A70] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70]"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#B59A70] text-[#B59A70]' : ''
            }`}
            strokeWidth={1.6}
          />
        </button>
      </div>

      {/* Product Details */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <p className="text-[11px] tracking-[0.12em] uppercase text-[#7A6443]">
            {product.categoryLabel}
          </p>

          <h3 className="mt-1.5 font-serif text-[20px] leading-[1.25] font-medium text-[#111111]">
            {product.name}
          </h3>

          <div className="mt-2.5 flex items-baseline gap-2.5 tabular-nums">
            <span className="text-[15px] font-semibold text-[#111111]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[13px] text-[#252525]/55 line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 pt-4 border-t border-[#111111]/8 grid grid-cols-[auto_1fr] gap-2">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-[#111111]/20 text-[11px] font-medium tracking-[0.1em] uppercase text-[#252525] hover:border-[#111111] hover:text-[#111111] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70]"
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>Quick View</span>
          </button>

          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to bag`}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70] ${
              justAdded
                ? 'bg-[#B59A70] text-white'
                : 'bg-[#111111] text-white hover:bg-[#252525]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
