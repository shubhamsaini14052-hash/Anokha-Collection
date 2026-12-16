import type { CategorySlug, Product } from './catalog';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  categoryLabel: string;
  variant: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  imageKey: Product['imageKey'];
  imageFocusClass: string;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateDiscountPercent(
  originalPrice?: number,
  price?: number
): number {
  if (!originalPrice || !price || originalPrice <= price) {
    return 0;
  }
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export interface ProductFilterOptions {
  category?: CategorySlug;
  query?: string;
  onlyBestSellers?: boolean;
  onlyFeatured?: boolean;
}

export function filterProducts(
  products: Product[],
  options: ProductFilterOptions
): Product[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();

  return products.filter((product) => {
    if (options.onlyFeatured && !product.isFeatured) {
      return false;
    }
    if (options.onlyBestSellers && !product.isBestSeller) {
      return false;
    }
    if (
      options.category &&
      options.category !== 'all' &&
      product.category !== options.category
    ) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = `${product.name} ${product.categoryLabel} ${product.materialNote} ${product.description}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function buildCartItemKey(productId: string, variant: string): string {
  return `${productId}::${variant}`;
}

export function addToCart(
  currentItems: CartItem[],
  product: Product,
  variant?: string
): CartItem[] {
  const chosenVariant = variant ?? product.variants[0] ?? 'Standard';
  const key = buildCartItemKey(product.id, chosenVariant);
  const existing = currentItems.find((item) => item.key === key);

  if (existing) {
    return currentItems.map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + 1 } : item
    );
  }

  return [
    ...currentItems,
    {
      key,
      productId: product.id,
      name: product.name,
      categoryLabel: product.categoryLabel,
      variant: chosenVariant,
      price: product.price,
      originalPrice: product.originalPrice,
      quantity: 1,
      imageKey: product.imageKey,
      imageFocusClass: product.imageFocusClass,
    },
  ];
}

export function updateCartQuantity(
  currentItems: CartItem[],
  key: string,
  delta: number
): CartItem[] {
  return currentItems
    .map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeFromCart(
  currentItems: CartItem[],
  key: string
): CartItem[] {
  return currentItems.filter((item) => item.key !== key);
}

export function calculateCartTotals(items: CartItem[]): {
  itemCount: number;
  subtotal: number;
  totalSavings: number;
} {
  return items.reduce(
    (acc, item) => {
      acc.itemCount += item.quantity;
      acc.subtotal += item.price * item.quantity;
      if (item.originalPrice && item.originalPrice > item.price) {
        acc.totalSavings += (item.originalPrice - item.price) * item.quantity;
      }
      return acc;
    },
    { itemCount: 0, subtotal: 0, totalSavings: 0 }
  );
}

export function toggleWishlistItem(
  wishlistIds: string[],
  productId: string
): string[] {
  if (wishlistIds.includes(productId)) {
    return wishlistIds.filter((id) => id !== productId);
  }
  return [...wishlistIds, productId];
}

export function validateNewsletterEmail(email: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return {
      valid: false,
      error: 'Please enter a valid email address (e.g. name@example.com).',
    };
  }
  return { valid: true };
}
