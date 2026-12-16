import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from './catalog';
import {
  addToCart,
  calculateCartTotals,
  calculateDiscountPercent,
  filterProducts,
  formatINR,
  removeFromCart,
  toggleWishlistItem,
  updateCartQuantity,
  validateNewsletterEmail,
} from './store-logic';

test('formatINR formats numbers with Indian grouping and rupee symbol', () => {
  assert.equal(formatINR(4490), '₹4,490');
  assert.equal(formatINR(125000), '₹1,25,000');
});

test('calculateDiscountPercent computes accurate rounded savings percentage', () => {
  assert.equal(calculateDiscountPercent(5400, 4490), 17);
  assert.equal(calculateDiscountPercent(undefined, 2000), 0);
  assert.equal(calculateDiscountPercent(2000, 2000), 0);
});

test('filterProducts filters by category, best sellers, and search query', () => {
  const featured = filterProducts(PRODUCTS, { onlyFeatured: true });
  assert.equal(featured.length, 8);

  const sarees = filterProducts(PRODUCTS, {
    onlyFeatured: true,
    category: 'sarees',
  });
  assert.equal(sarees.length, 2);

  const searchWinter = filterProducts(PRODUCTS, { query: 'winter' });
  assert.ok(searchWinter.length >= 4);
  assert.ok(
    searchWinter.some((p) => p.id === 'anokha-stitched-suit-winter')
  );
});

test('cart operations add, increment, decrement, remove, and compute totals', () => {
  const saree = PRODUCTS[0];
  const unstitchedSaree = PRODUCTS[1];

  let cart = addToCart([], saree, 'M');
  cart = addToCart(cart, saree, 'M');
  cart = addToCart(cart, unstitchedSaree, '5.5m Saree + 0.8m Blouse Piece');

  const totals = calculateCartTotals(cart);
  assert.equal(totals.itemCount, 3);
  assert.equal(totals.subtotal, saree.price * 2 + unstitchedSaree.price);
  assert.ok(totals.totalSavings > 0);

  const decreased = updateCartQuantity(cart, `${saree.id}::M`, -2);
  assert.equal(decreased.length, 1);
  assert.equal(decreased[0].productId, unstitchedSaree.id);

  const emptied = removeFromCart(
    decreased,
    `${unstitchedSaree.id}::5.5m Saree + 0.8m Blouse Piece`
  );
  assert.equal(emptied.length, 0);
});

test('toggleWishlistItem adds and removes product IDs idempotently', () => {
  const added = toggleWishlistItem([], 'anokha-stitched-saree-chanderi');
  assert.deepEqual(added, ['anokha-stitched-saree-chanderi']);
  const removed = toggleWishlistItem(added, 'anokha-stitched-saree-chanderi');
  assert.deepEqual(removed, []);
});

test('validateNewsletterEmail rejects empty/malformed emails and accepts valid ones', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('guest@anokha.example').valid, true);
});
