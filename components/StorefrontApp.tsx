'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import {
  PRODUCTS,
  SUPPORT_TOPICS,
  type CategorySlug,
  type Product,
} from '@/lib/catalog';
import {
  addToCart,
  calculateCartTotals,
  filterProducts,
  removeFromCart,
  toggleWishlistItem,
  updateCartQuantity,
  type CartItem,
} from '@/lib/store-logic';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import BrandIntro from './BrandIntro';
import CollectionsSection from './CollectionsSection';
import FeaturedProducts from './FeaturedProducts';
import NewArrivals from './NewArrivals';
import NewsletterSection from './NewsletterSection';
import Footer from './Footer';
import type { InfoModalContent } from './InfoModal';

const SearchModal = dynamic(() => import('./SearchModal'), { ssr: false });
const QuickViewModal = dynamic(() => import('./QuickViewModal'), {
  ssr: false,
});
const CartDrawer = dynamic(() => import('./CartDrawer'), { ssr: false });
const WishlistDrawer = dynamic(() => import('./WishlistDrawer'), {
  ssr: false,
});
const InfoModal = dynamic(() => import('./InfoModal'), { ssr: false });

interface StorefrontAppProps {
  whyChooseAndTestimonials: React.ReactNode;
  contactSection: React.ReactNode;
}

export default function StorefrontApp({
  whyChooseAndTestimonials,
  contactSection,
}: StorefrontAppProps) {
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('all');
  const [bestSellersOnly, setBestSellersOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [infoModal, setInfoModal] = useState<InfoModalContent | null>(null);

  const featuredProducts = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        onlyFeatured: true,
        category: activeCategory,
        onlyBestSellers: bestSellersOnly,
        query: searchQuery,
      }),
    [activeCategory, bestSellersOnly, searchQuery]
  );

  const newArrivalProducts = useMemo(
    () => PRODUCTS.filter((product) => product.isNewArrival),
    []
  );

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return PRODUCTS.slice(0, 6);
    }
    return filterProducts(PRODUCTS, { query: searchQuery });
  }, [searchQuery]);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((product) => wishlistIds.includes(product.id)),
    [wishlistIds]
  );

  const { itemCount: cartCount } = useMemo(
    () => calculateCartTotals(cartItems),
    [cartItems]
  );

  const handleSelectCategoryAndScroll = (
    category: CategorySlug,
    onlyBest = false
  ) => {
    setActiveCategory(category);
    setBestSellersOnly(onlyBest);
    const shopEl = document.getElementById('shop');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToCart = (product: Product, variant?: string) => {
    setCartItems((prev) => addToCart(prev, product, variant));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => toggleWishlistItem(prev, productId));
  };

  const handleMoveWishlistToCart = (product: Product) => {
    handleAddToCart(product);
    setWishlistIds((prev) => prev.filter((id) => id !== product.id));
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  };

  const handleOpenAccountPreview = () => {
    setInfoModal({
      title: 'Guest Profile Preview',
      subtitle: 'Interactive Demo Mode',
      paragraphs: [
        'Account sign-in and saved order histories are intentionally disabled in this homepage prototype.',
        `Your current session holds ${cartCount} bag item${cartCount === 1 ? '' : 's'} and ${wishlistIds.length} wishlisted piece${wishlistIds.length === 1 ? '' : 's'} locally in browser state.`,
      ],
    });
  };

  const handleOpenStoryModal = () => {
    setInfoModal({
      title: 'About Anokha Collection',
      subtitle: "Shopping & Retail · Women's Clothing Store",
      paragraphs: [
        'Based in Kanker Khera, Meerut, Anokha Collection is a dedicated women’s clothing store focused on elegance, individuality, and seasonal versatility.',
        'We offer stitched and unstitched sarees along with stitched, unstitched, and semi-stitched suits curated across both summer and winter collections.',
        'Open 24 hours across all days of the week—reach us directly at +91 63999 75511 for inquiries.',
      ],
    });
  };

  const handleOpenSupportTopic = (key: string) => {
    const topic = SUPPORT_TOPICS[key];
    if (!topic) return;
    setInfoModal({
      title: topic.title,
      subtitle: 'Customer Support Placeholder',
      paragraphs: [topic.summary, ...topic.details],
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#252525]">
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={handleOpenAccountPreview}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={handleSelectCategoryAndScroll}
      />

      <main className="flex-1">
        <HeroSection />
        <BrandIntro onOpenStory={handleOpenStoryModal} />
        <CollectionsSection
          onExploreCategory={(cat) => handleSelectCategoryAndScroll(cat, false)}
        />
        <FeaturedProducts
          products={featuredProducts}
          activeCategory={activeCategory}
          bestSellersOnly={bestSellersOnly}
          searchQuery={searchQuery}
          wishlistIds={wishlistIds}
          onSelectFilter={(cat, best) => {
            setActiveCategory(cat);
            setBestSellersOnly(Boolean(best));
          }}
          onClearSearch={() => setSearchQuery('')}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(product) => setQuickViewProduct(product)}
          onAddToCart={(product) => handleAddToCart(product)}
        />
        <NewArrivals
          products={newArrivalProducts}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(product) => setQuickViewProduct(product)}
          onAddToCart={(product) => handleAddToCart(product)}
        />
        {whyChooseAndTestimonials}
        <NewsletterSection />
        {contactSection}
      </main>

      <Footer
        onOpenSupportTopic={handleOpenSupportTopic}
        onShowNotice={(title, body) =>
          setInfoModal({
            title,
            subtitle: 'Demo Navigation Notice',
            paragraphs: [body],
          })
        }
      />

      {/* Interactive Modals & Drawers — code-split & loaded on demand */}
      {isSearchOpen && (
        <SearchModal
          isOpen={isSearchOpen}
          query={searchQuery}
          results={searchResults}
          onQueryChange={setSearchQuery}
          onClose={() => setIsSearchOpen(false)}
          onSelectProduct={(product) => {
            setIsSearchOpen(false);
            setQuickViewProduct(product);
          }}
          onApplyToShop={() => {
            setIsSearchOpen(false);
            setActiveCategory('all');
            setBestSellersOnly(false);
            document
              .getElementById('shop')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      )}

      {quickViewProduct && (
        <QuickViewModal
          key={quickViewProduct.id}
          product={quickViewProduct}
          isWishlisted={wishlistIds.includes(quickViewProduct.id)}
          onClose={() => setQuickViewProduct(null)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />
      )}

      {isCartOpen && (
        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={(key, delta) =>
            setCartItems((prev) => updateCartQuantity(prev, key, delta))
          }
          onRemoveItem={(key) =>
            setCartItems((prev) => removeFromCart(prev, key))
          }
        />
      )}

      {isWishlistOpen && (
        <WishlistDrawer
          isOpen={isWishlistOpen}
          items={wishlistProducts}
          onClose={() => setIsWishlistOpen(false)}
          onRemove={(productId) =>
            setWishlistIds((prev) => prev.filter((id) => id !== productId))
          }
          onMoveToCart={handleMoveWishlistToCart}
        />
      )}

      {infoModal && (
        <InfoModal content={infoModal} onClose={() => setInfoModal(null)} />
      )}
    </div>
  );
}
