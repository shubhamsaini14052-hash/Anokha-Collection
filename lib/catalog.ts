export type CategorySlug =
  | 'all'
  | 'apparel'
  | 'jewellery'
  | 'home-living'
  | 'gift-sets';

export type ImageKey =
  | 'hero'
  | 'atelier'
  | 'apparel'
  | 'jewellery'
  | 'home'
  | 'gift';

export interface CollectionCategory {
  id: Exclude<CategorySlug, 'all'>;
  name: string;
  subtitle: string;
  description: string;
  imageKey: ImageKey;
  cropClass: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategorySlug, 'all'>;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  imageKey: ImageKey;
  imageFocusClass: string;
  variants: string[];
  materialNote: string;
  description: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: 'compass' | 'gem' | 'shopping-bag' | 'heart-handshake';
}

export interface DemoTestimonial {
  id: string;
  quote: string;
  authorName: string;
  city: string;
  collectionPurchased: string;
  demoLabel: string;
}

export interface SupportTopic {
  id: string;
  title: string;
  summary: string;
  details: string[];
}

/**
 * Editable Demo Collections
 * Illustrative demo categories showcasing how Anokha Collection can present its range.
 */
export const COLLECTIONS: CollectionCategory[] = [
  {
    id: 'apparel',
    name: 'Handcrafted Apparel',
    subtitle: 'Illustrative Demo Collection',
    description:
      'Breathable Chanderi silks, woven cotton-linen silhouettes, and understated festive drapes.',
    imageKey: 'apparel',
    cropClass: 'object-center',
  },
  {
    id: 'jewellery',
    name: 'Artisanal Jewellery',
    subtitle: 'Illustrative Demo Collection',
    description:
      'Sculptural brushed-brass accents, freshwater pearl drops, and heirloom-inspired cuffs.',
    imageKey: 'jewellery',
    cropClass: 'object-center',
  },
  {
    id: 'home-living',
    name: 'Home & Living',
    subtitle: 'Illustrative Demo Collection',
    description:
      'Fluted stoneware vessels, woven table linens, and serene brass decor for quiet interiors.',
    imageKey: 'home',
    cropClass: 'object-center',
  },
  {
    id: 'gift-sets',
    name: 'Curated Gift Sets',
    subtitle: 'Illustrative Demo Collection',
    description:
      'Thoughtfully composed linen keepsake boxes pairing silk stoles with signature accents.',
    imageKey: 'gift',
    cropClass: 'object-center',
  },
];

/**
 * Editable Demo Product Catalog (8 Featured + 4 New Arrivals)
 * All prices are illustrative demo amounts in INR.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'anokha-chanderi-kurta-set',
    name: 'Noor Ivory Chanderi Kurta Set',
    category: 'apparel',
    categoryLabel: 'Handcrafted Apparel',
    price: 4490,
    originalPrice: 5400,
    isBestSeller: true,
    isFeatured: true,
    imageKey: 'apparel',
    imageFocusClass: 'object-center',
    variants: ['XS', 'S', 'M', 'L', 'XL'],
    materialNote: 'Handloom Chanderi Silk-Cotton · Demo Listing',
    description:
      'An airy ivory Chanderi ensemble accented with a delicate woven gold border, tailored for effortless daytime poise and evening gatherings.',
  },
  {
    id: 'anokha-crescent-pearl-drops',
    name: 'Chandni Crescent Pearl Drops',
    category: 'jewellery',
    categoryLabel: 'Artisanal Jewellery',
    price: 1890,
    originalPrice: 2350,
    isBestSeller: true,
    isFeatured: true,
    imageKey: 'jewellery',
    imageFocusClass: 'object-center',
    variants: ['Matte Gold', 'Antique Brass'],
    materialNote: 'Hand-Hammered Brass & Pearl · Demo Listing',
    description:
      'Lightweight crescent silhouettes finished in warm matte gold with luminous freshwater pearl drops.',
  },
  {
    id: 'anokha-fluted-stoneware-vase',
    name: 'Aarav Fluted Ceramic Vase',
    category: 'home-living',
    categoryLabel: 'Home & Living',
    price: 2250,
    originalPrice: 2750,
    isFeatured: true,
    imageKey: 'home',
    imageFocusClass: 'object-[35%_55%] scale-[1.08]',
    variants: ['Tall (24 cm)', 'Medium (18 cm)'],
    materialNote: 'Matte Glazed Stoneware · Demo Listing',
    description:
      'Minimalist vertical fluting in warm ivory stoneware, sculpted to anchor consoles, dining tables, and sunlit corners.',
  },
  {
    id: 'anokha-keepsake-gift-edit',
    name: 'Suhana Linen Keepsake Gift Box',
    category: 'gift-sets',
    categoryLabel: 'Curated Gift Sets',
    price: 3690,
    originalPrice: 4400,
    isBestSeller: true,
    isFeatured: true,
    imageKey: 'gift',
    imageFocusClass: 'object-center',
    variants: ['Champagne Silk', 'Warm Ivory'],
    materialNote: 'Linen Box, Silk Stole & Brass Pendant · Demo Listing',
    description:
      'A signature presentation box housing a supple champagne-hued silk stole paired with a minimal brushed-brass bar pendant.',
  },
  {
    id: 'anokha-raw-linen-tunic',
    name: 'Ira Draped Raw Linen Tunic',
    category: 'apparel',
    categoryLabel: 'Handcrafted Apparel',
    price: 3890,
    originalPrice: 4600,
    isFeatured: true,
    imageKey: 'hero',
    imageFocusClass: 'object-[76%_42%] scale-[1.22]',
    variants: ['S', 'M', 'L', 'XL'],
    materialNote: 'Pure Handspun Linen-Silk · Demo Listing',
    description:
      'Architectural shoulder drape in natural oatmeal linen-silk, designed with clean collar lines for timeless everyday wear.',
  },
  {
    id: 'anokha-hammered-brass-cuff',
    name: 'Meera Hammered Brass Cuff',
    category: 'jewellery',
    categoryLabel: 'Artisanal Jewellery',
    price: 1650,
    originalPrice: 1990,
    isBestSeller: true,
    isFeatured: true,
    imageKey: 'atelier',
    imageFocusClass: 'object-[46%_44%] scale-[1.16]',
    variants: ['Adjustable'],
    materialNote: 'Textured Matte Brass · Demo Listing',
    description:
      'Open-back architectural cuff hand-textured for subtle light play, effortless to wear solo or stacked.',
  },
  {
    id: 'anokha-brushed-brass-tray',
    name: 'Kashi Brushed Brass Valet Tray',
    category: 'home-living',
    categoryLabel: 'Home & Living',
    price: 1950,
    originalPrice: 2400,
    isFeatured: true,
    imageKey: 'home',
    imageFocusClass: 'object-[72%_78%] scale-[1.18]',
    variants: ['Oval 26 cm', 'Oval 32 cm'],
    materialNote: 'Solid Spun Brass · Demo Listing',
    description:
      'Softly curved oval platter in satin-brushed brass, crafted to hold fragrances, keys, or daily jewellery.',
  },
  {
    id: 'anokha-zari-border-dupatta',
    name: 'Tara Woven Zari Silk Dupatta',
    category: 'apparel',
    categoryLabel: 'Handcrafted Apparel',
    price: 2790,
    originalPrice: 3290,
    isFeatured: true,
    imageKey: 'apparel',
    imageFocusClass: 'object-[82%_56%] scale-[1.24]',
    variants: ['Ivory & Gold'],
    materialNote: 'Chanderi Silk Weave · Demo Listing',
    description:
      'Featherlight translucent drape finished with fine muted-gold selvedge borders for understated festive elegance.',
  },
  // 4 New Arrivals
  {
    id: 'anokha-speckled-trinket-dish',
    name: 'Mitti Speckled Ceramic Dish',
    category: 'home-living',
    categoryLabel: 'Home & Living',
    price: 1290,
    isNewArrival: true,
    imageKey: 'atelier',
    imageFocusClass: 'object-[86%_62%] scale-[1.22]',
    variants: ['Warm Sand'],
    materialNote: 'Wheel-Thrown Ceramic · Demo Listing',
    description:
      'Organic pinched-rim stoneware dish with subtle mineral speckling, ideal for bedside rings and keepsakes.',
  },
  {
    id: 'anokha-woven-fringed-throw',
    name: 'Ruh Handloomed Cotton Throw',
    category: 'home-living',
    categoryLabel: 'Home & Living',
    price: 2950,
    isNewArrival: true,
    imageKey: 'atelier',
    imageFocusClass: 'object-[32%_56%] scale-[1.05]',
    variants: ['140 x 200 cm'],
    materialNote: 'Unbleached Cotton Weave · Demo Listing',
    description:
      'Tactile slubbed cotton throw with delicate hand-knotted fringe edges in natural unbleached ivory.',
  },
  {
    id: 'anokha-zari-bar-pendant-set',
    name: 'Zoya Minimalist Bar Necklace Edit',
    category: 'gift-sets',
    categoryLabel: 'Curated Gift Sets',
    price: 2490,
    isNewArrival: true,
    imageKey: 'gift',
    imageFocusClass: 'object-[58%_54%] scale-[1.18]',
    variants: ['Brushed Gold Tone'],
    materialNote: 'Gift Boxed Edition · Demo Listing',
    description:
      'Clean horizontal brass bar pendant resting atop a soft silk square inside a signature linen presentation box.',
  },
  {
    id: 'anokha-travertine-linen-drape',
    name: 'Sana Pleated Linen Window Panel',
    category: 'apparel',
    categoryLabel: 'Home & Living',
    price: 3490,
    isNewArrival: true,
    imageKey: 'hero',
    imageFocusClass: 'object-[48%_45%] scale-[1.08]',
    variants: ['Natural Oat'],
    materialNote: 'Washed European-Grade Linen · Demo Listing',
    description:
      'Softly filtering architectural linen drapery in warm alabaster tones for calm, sunlit living spaces.',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'curated',
    title: 'Carefully Curated Collections',
    description:
      'Each piece is selected for harmonious form, restrained detail, and enduring versatility across seasons.',
    iconName: 'compass',
  },
  {
    id: 'quality',
    title: 'Quality-Focused Selection',
    description:
      'Thoughtful attention to tactile natural weaves, balanced proportions, and refined material finishes.',
    iconName: 'gem',
  },
  {
    id: 'convenient',
    title: 'Convenient Shopping Experience',
    description:
      'Intuitive category discovery, clear quick-view details, and an effortless bag and wishlist flow.',
    iconName: 'shopping-bag',
  },
  {
    id: 'customer-first',
    title: 'Customer-First Approach',
    description:
      'Designed around clarity, transparency, and warm hospitality at every step of your shopping journey.',
    iconName: 'heart-handshake',
  },
];

export const TESTIMONIALS: DemoTestimonial[] = [
  {
    id: 'demo-review-1',
    quote:
      'The ivory Chanderi drape feels effortless yet considered. Every detail, from the quiet packaging to the weave texture, reflects thoughtful curation.',
    authorName: 'Aanya M.',
    city: 'New Delhi',
    collectionPurchased: 'Handcrafted Apparel',
    demoLabel: 'Illustrative Demo Review',
  },
  {
    id: 'demo-review-2',
    quote:
      'I loved being able to compare pieces in Quick View and save favourites before deciding. The brass accents look even more refined in natural daylight.',
    authorName: 'Rohan K.',
    city: 'Mumbai',
    collectionPurchased: 'Home & Living',
    demoLabel: 'Illustrative Demo Review',
  },
  {
    id: 'demo-review-3',
    quote:
      'Selected the linen keepsake box for a family milestone—clean, timeless, and completely free of visual clutter.',
    authorName: 'Meera S.',
    city: 'Bengaluru',
    collectionPurchased: 'Curated Gift Sets',
    demoLabel: 'Illustrative Demo Review',
  },
];

export const SUPPORT_TOPICS: Record<string, SupportTopic> = {
  faqs: {
    id: 'faqs',
    title: 'Frequently Asked Questions (Demo Preview)',
    summary:
      'Illustrative placeholder guidance demonstrating how Anokha Collection can answer shopper questions.',
    details: [
      'Catalog Preview: All items, prices in INR, and availability labels shown here are illustrative demo entries.',
      'Sizing & Fit: Apparel sizes (XS–XL) include garment measurement guidance inside the Quick View experience.',
      'Care Guidance: Natural handloom textiles and brushed brass pieces benefit from gentle dry care and dry cloth wiping.',
    ],
  },
  shipping: {
    id: 'shipping',
    title: 'Shipping Information (Demo Placeholder)',
    summary:
      'Placeholder policy layout for showcasing dispatch timelines and delivery coverage once live.',
    details: [
      'This interactive homepage is a design prototype and does not process live shipments.',
      'In a live storefront, standard dispatch windows, PIN-code checks, and tracking links would appear here.',
    ],
  },
  returns: {
    id: 'returns',
    title: 'Returns & Exchanges (Demo Placeholder)',
    summary:
      'Placeholder policy layout illustrating how transparent exchange guidelines can be presented.',
    details: [
      'No real orders or returns are processed in this demo storefront.',
      'Once launched, eligible return windows, unworn condition notes, and support contact links can be configured here.',
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy (Demo Placeholder)',
    summary:
      'Placeholder privacy notice confirming this demo operates strictly in your browser.',
    details: [
      'Cart, wishlist, and newsletter form interactions stay strictly in local browser state during your session.',
      'No personal data, payment credentials, or email addresses are transmitted to external servers.',
    ],
  },
};
