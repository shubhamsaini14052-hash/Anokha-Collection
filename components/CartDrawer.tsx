'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { CATALOG_IMAGES } from '@/lib/catalog-media';
import {
  calculateCartTotals,
  formatINR,
  type CartItem,
} from '@/lib/store-logic';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
}

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { itemCount, subtotal, totalSavings } = calculateCartTotals(items);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 bg-[#111111]/45 backdrop-blur-xs flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-[#F8F6F1] h-full flex flex-col border-l border-[#111111]/12 shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-[#111111]/10 flex items-center justify-between">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-serif text-2xl font-normal text-[#111111]"
            >
              Shopping Bag
            </h2>
            <p className="text-xs text-[#7A6443] tabular-nums">
              {itemCount} demo item{itemCount === 1 ? '' : 's'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 inline-flex items-center justify-center text-[#111111] hover:text-[#B59A70] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag
                className="w-8 h-8 text-[#B59A70] mb-4"
                strokeWidth={1.4}
              />
              <p className="font-serif text-2xl text-[#111111]">
                Your bag is currently empty
              </p>
              <p className="mt-2 text-sm text-[#252525]/75 max-w-xs">
                Explore our curated collections and add pieces to preview the
                shopping bag experience.
              </p>
              <a
                href="#shop"
                onClick={onClose}
                className="mt-6 bg-[#111111] text-white px-6 py-3 text-xs tracking-[0.14em] uppercase hover:bg-[#252525] transition-colors"
              >
                Explore Curated Pieces
              </a>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => {
                const media = CATALOG_IMAGES[item.imageKey];
                return (
                  <li
                    key={item.key}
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
                          <h3 className="font-serif text-lg text-[#111111] leading-snug">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[#7A6443] mt-0.5">
                            Option: {item.variant}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name} (${item.variant})`}
                          className="p-1 text-[#252525]/55 hover:text-[#111111] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#111111]/15 bg-[#F8F6F1]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#111111] hover:bg-[#EDE5D8] transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium tabular-nums text-[#111111]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#111111] hover:bg-[#EDE5D8] transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#111111] tabular-nums">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#111111]/10 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#252525]">
                <span>Demo Subtotal</span>
                <span
                  data-testid="cart-subtotal"
                  className="text-base font-semibold text-[#111111] tabular-nums"
                >
                  {formatINR(subtotal)}
                </span>
              </div>
              {totalSavings > 0 && (
                <div className="flex items-center justify-between text-xs text-[#7A6443]">
                  <span>Illustrative Demo Savings</span>
                  <span className="tabular-nums">-{formatINR(totalSavings)}</span>
                </div>
              )}
            </div>

            <div className="p-3 bg-[#EDE5D8]/65 border border-[#111111]/10 text-xs leading-relaxed text-[#252525]">
              Interactive Storefront Preview: Checkout, payments, and order
              processing are not active in this homepage demonstration.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
