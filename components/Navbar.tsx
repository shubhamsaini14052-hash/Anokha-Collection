'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  ChevronDown,
} from 'lucide-react';
import { COLLECTIONS, type CategorySlug } from '@/lib/catalog';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onSelectCategory: (category: CategorySlug, bestSellersOnly?: boolean) => void;
}

export default function Navbar({
  cartCount,
  wishlistCount,
  onOpenSearch,
  onOpenAccount,
  onOpenWishlist,
  onOpenCart,
  onSelectCategory,
}: NavbarProps) {
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setShopDropdownOpen(false);
        setMobileShopOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleCategoryNav = (
    category: CategorySlug,
    bestSellersOnly = false
  ) => {
    setShopDropdownOpen(false);
    setMobileShopOpen(false);
    onSelectCategory(category, bestSellersOnly);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-[#F8F6F1]/95 backdrop-blur-sm border-b border-[#111111]/10"
    >
      {/* Primary Header Row */}
      <div className="max-w-[1360px] mx-auto h-13 lg:h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 lg:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="font-serif text-[14px] sm:text-base lg:text-xl font-semibold tracking-[0.11em] lg:tracking-[0.18em] uppercase text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70]"
        >
          ANOKHA COLLECTION
        </a>

        {/* Zone 2: Desktop Primary Navigation (visible lg+) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[12px] font-medium tracking-[0.11em] xl:tracking-[0.12em] uppercase text-[#252525]"
        >
          <a
            href="#home"
            className="py-1 border-b border-transparent hover:border-[#B59A70] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
          >
            Home
          </a>

          <div
            className="relative"
            onMouseEnter={() => setShopDropdownOpen(true)}
            onMouseLeave={() => setShopDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setShopDropdownOpen((prev) => !prev)}
              aria-expanded={shopDropdownOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1 py-1 border-b border-transparent hover:border-[#B59A70] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 uppercase tracking-[0.11em] xl:tracking-[0.12em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70]"
            >
              <span>Shop</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  shopDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {shopDropdownOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full pt-2 w-64 z-50"
              >
                <div className="bg-white border border-[#111111]/12 shadow-lg py-2">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleCategoryNav('all', false)}
                    className="w-full text-left px-5 py-2.5 text-xs tracking-[0.1em] uppercase text-[#111111] font-medium hover:bg-[#F8F6F1] hover:text-[#B59A70] transition-colors"
                  >
                    All Curated Pieces
                  </button>
                  <div className="my-1 border-t border-[#111111]/8" />
                  {COLLECTIONS.map((collection) => (
                    <button
                      key={collection.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleCategoryNav(collection.id, false)}
                      className="w-full text-left px-5 py-2.5 text-[13px] normal-case tracking-normal text-[#252525] hover:bg-[#F8F6F1] hover:text-[#111111] transition-colors flex items-center justify-between"
                    >
                      <span>{collection.name}</span>
                      <span className="text-[11px] text-[#B59A70]">View</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#new-arrivals"
            className="py-1 border-b border-transparent hover:border-[#B59A70] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
          >
            New Arrivals
          </a>

          <a
            href="#shop"
            onClick={(e) => {
              e.preventDefault();
              handleCategoryNav('all', true);
            }}
            className="py-1 border-b border-transparent hover:border-[#B59A70] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
          >
            Best Sellers
          </a>

          <a
            href="#story"
            className="py-1 border-b border-transparent hover:border-[#B59A70] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
          >
            About Us
          </a>

          <a
            href="#contact"
            className="py-1 border-b border-transparent hover:border-[#B59A70] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Interactive Utility Icons */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center justify-center w-8 h-9 sm:w-10 sm:h-10 text-[#111111] hover:text-[#B59A70] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70]"
            aria-label="Search collection"
          >
            <Search className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            className="inline-flex items-center justify-center w-8 h-9 sm:w-10 sm:h-10 text-[#111111] hover:text-[#B59A70] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70]"
            aria-label="Demo guest account"
          >
            <User className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            className="relative inline-flex items-center justify-center w-8 h-9 sm:w-10 sm:h-10 text-[#111111] hover:text-[#B59A70] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70]"
            aria-label={`Open wishlist (${wishlistCount} saved)`}
          >
            <Heart className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" strokeWidth={1.6} />
            {wishlistCount > 0 && (
              <span
                data-testid="wishlist-count"
                className="absolute top-1 right-0 min-w-[15px] h-4 px-1 bg-[#B59A70] text-white text-[10px] font-medium leading-4 text-center tabular-nums"
              >
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center justify-center w-8 h-9 sm:w-10 sm:h-10 text-[#111111] hover:text-[#B59A70] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70]"
            aria-label={`Open shopping bag (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
          >
            <ShoppingBag className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" strokeWidth={1.6} />
            <span
              data-testid="cart-count"
              className={`absolute top-1 right-0 min-w-[15px] h-4 px-1 text-[10px] font-medium leading-4 text-center tabular-nums transition-colors ${
                cartCount > 0
                  ? 'bg-[#111111] text-white'
                  : 'bg-[#EDE5D8] text-[#252525]'
              }`}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Compact Horizontal Top Header Nav Strip for Mobile & Tablet (<1024px, No 3-Line Menu) */}
      <nav
        aria-label="Mobile and tablet top navigation"
        className="lg:hidden border-t border-[#111111]/8 bg-[#F8F6F1]/95"
      >
        <div className="px-4 sm:px-6 h-10 flex items-center sm:justify-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar text-[11px] font-medium tracking-[0.1em] uppercase text-[#252525]">
          <a
            href="#home"
            onClick={() => setMobileShopOpen(false)}
            className="py-1.5 hover:text-[#111111] whitespace-nowrap shrink-0"
          >
            Home
          </a>

          <button
            type="button"
            onClick={() => setMobileShopOpen((prev) => !prev)}
            aria-expanded={mobileShopOpen}
            className="inline-flex items-center gap-1 py-1.5 hover:text-[#111111] whitespace-nowrap shrink-0 uppercase tracking-[0.1em]"
          >
            <span>Shop</span>
            <ChevronDown
              className={`w-3 h-3 transition-transform duration-150 ${
                mobileShopOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <a
            href="#new-arrivals"
            onClick={() => setMobileShopOpen(false)}
            className="py-1.5 hover:text-[#111111] whitespace-nowrap shrink-0"
          >
            New Arrivals
          </a>

          <a
            href="#shop"
            onClick={(e) => {
              e.preventDefault();
              handleCategoryNav('all', true);
            }}
            className="py-1.5 hover:text-[#111111] whitespace-nowrap shrink-0"
          >
            Best Sellers
          </a>

          <a
            href="#story"
            onClick={() => setMobileShopOpen(false)}
            className="py-1.5 hover:text-[#111111] whitespace-nowrap shrink-0"
          >
            About Us
          </a>

          <a
            href="#contact"
            onClick={() => setMobileShopOpen(false)}
            className="py-1.5 hover:text-[#111111] whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </div>

        {mobileShopOpen && (
          <div className="border-t border-[#111111]/10 bg-white px-4 py-2.5 flex items-center gap-4 overflow-x-auto no-scrollbar text-xs text-[#252525]">
            <button
              type="button"
              onClick={() => handleCategoryNav('all', false)}
              className="font-medium text-[#111111] hover:text-[#B59A70] whitespace-nowrap shrink-0"
            >
              All Pieces
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => handleCategoryNav(col.id, false)}
                className="hover:text-[#111111] whitespace-nowrap shrink-0"
              >
                {col.name}
              </button>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
