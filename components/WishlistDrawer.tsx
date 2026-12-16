'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { CATALOG_IMAGES } from '@/lib/catalog-media';
import { formatINR } from '@/lib/store-logic';

interface WishlistDrawerProps {
  isOpen: boolean;
  items: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
}

export default function WishlistDrawer({
  isOpen,
  items,
  onClose,
  onRemove,
  onMoveToCart,
}: WishlistDrawerProps) {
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
      aria-labelledby="wishlist-drawer-title"
      className="fixed inset-0 z-50 bg-[#111111]/45 backdrop-blur-xs flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-[#F8F6F1] h-full flex flex-col border-l border-[#111111]/12 shadow-2xl">
        <div className="px-6 py-5 bg-white border-b border-[#111111]/10 flex items-center justify-between">
          <div>
            <h2
              id="wishlist-drawer-title"
              className="font-serif text-2xl font-normal text-[#111111]"
            >
              Saved Wishlist
            </h2>
            <p className="text-xs text-[#7A6443] tabular-nums">
              {items.length} saved piece{items.length === 1 ? '' : 's'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-10 h-10 inline-flex items-center justify-center text-[#111111] hover:text-[#B59A70] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Heart
                className="w-8 h-8 text-[#B59A70] mb-4"
                strokeWidth={1.4}
              />
              <p className="font-serif text-2xl text-[#111111]">
                No saved pieces yet
              </p>
              <p className="mt-2 text-sm text-[#252525]/75 max-w-xs">
                Tap the heart icon on any product card to curate your personal
                shortlist.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => {
                const media = CATALOG_IMAGES[item.imageKey];
                return (
                  <li
                    key={item.id}
                    className="bg-white border border-[#111111]/10 p-4 flex gap-4"
                  >
                    <div className="relative w-20 h-20 bg-[#EDE5D8] shrink-0 overflow-hidden">
                      <Image
                        src={media.src}
                        alt={item.name}
                        fill
                        sizes="80px"
                        referrerPolicy="no-referrer"
                        className={`object-cover ${item.imageFocusClass}`}
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] tracking-[0.12em] uppercase text-[#7A6443]">
                            {item.categoryLabel}
                          </p>
                          <h3 className="font-serif text-lg text-[#111111] leading-snug">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-[#111111] tabular-nums">
                            {formatINR(item.price)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          aria-label={`Remove ${item.name} from wishlist`}
                          className="p-1 text-[#252525]/55 hover:text-[#111111] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onMoveToCart(item)}
                        className="mt-3 w-full inline-flex items-center justify-center gap-1.5 bg-[#111111] text-white py-2 px-3 text-[11px] font-medium tracking-[0.12em] uppercase hover:bg-[#252525] transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Bag</span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
