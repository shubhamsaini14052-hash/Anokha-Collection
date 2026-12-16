export type CategorySlug =
  | 'all'
  | 'sarees'
  | 'stitched-suits'
  | 'unstitched-suits'
  | 'semi-stitched-suits';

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
  shortLabel: string;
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
 * Editable Product Collections
 * Reflects Anokha Collection's core saree and suit offerings across summer and winter seasons.
 */
export const COLLECTIONS: CollectionCategory[] = [
  {
    id: 'sarees',
    name: 'Stitched & Unstitched Sarees',
    shortLabel: 'Sarees',
    subtitle: 'Summer & Winter Editions',
    description:
      'Effortless ready-to-drape stitched sarees alongside timeless unstitched drapes for everyday wear and festive occasions.',
    imageKey: 'apparel',
    cropClass: 'object-center',
  },
  {
    id: 'stitched-suits',
    name: 'Stitched Suits',
    shortLabel: 'Stitched Suits',
    subtitle: 'Ready-to-Wear · All Seasons',
    description:
      'Tailored stitched suit sets crafted in breathable summer weaves and cosy winter fabrics for refined daily comfort.',
    imageKey: 'hero',
    cropClass: 'object-[70%_center]',
  },
  {
    id: 'unstitched-suits',
    name: 'Unstitched Suits',
    shortLabel: 'Unstitched Suits',
    subtitle: 'Custom Tailoring · Summer & Winter',
    description:
      'Coordinated three-piece unstitched dress materials with matching bottoms and dupattas, tailored to your personal fit.',
    imageKey: 'atelier',
    cropClass: 'object-center',
  },
  {
    id: 'semi-stitched-suits',
    name: 'Semi-Stitched Suits',
    shortLabel: 'Semi-Stitched Suits',
    subtitle: 'Flexible Sizing · Summer & Winter',
    description:
      'Pre-finished necklines and borders with adjustable sizing panels across festive summer drapes and winter ensembles.',
    imageKey: 'gift',
    cropClass: 'object-center',
  },
];

/**
 * Editable Storefront Product Catalog (8 Featured + 4 New Arrivals)
 * Showcases Stitched & Unstitched Sarees, Stitched Suits, Unstitched Suits,
 * and Semi-Stitched Suits across Summer & Winter Collections with illustrative demo pricing in INR.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'anokha-stitched-saree-chanderi',
    name: 'Stitched Ready-to-Drape Chanderi Saree',
    category: 'sarees',
    categoryLabel: 'Stitched Saree · Summer Collection',
    price: 4490,
    originalPrice: 5400,
    isBestSeller: true,
    isFeatured: true,
    imageKey: 'apparel',
    imageFocusClass: 'object-center',
    variants: ['XS', 'S', 'M', 'L', 'XL'],
    materialNote: 'Stitched Saree · Summer Collection · Demo Listing',
    description:
      'Pre-pleated stitched Chanderi saree in warm ivory with a delicate woven gold border—designed for graceful, effortless draping in minutes.',
  },
  {
    id: 'anokha-unstitched-saree-zari',
    name: 'Unstitched Handloom Zari Saree',
    category: 'sarees',
    categoryLabel: 'Unstitched Saree · Winter Collection',
    price: 3890,
    originalPrice: 4600,
    isBestSeller: true,
    isFeatured: true,
    imageKey: 'hero',
    imageFocusClass: 'object-[72%_40%] scale-[1.12]',
    variants: ['5.5m Saree + 0.8m Blouse Piece'],
    materialNote: 'Unstitched Saree · Winter Collection · Demo Listing',
    description:
      'Classic unstitched winter-weight silk-blend saree featuring a rich woven pallu and matching unstitched blouse piece.',
  },
  {
    id: 'anokha-stitched-suit-ivory',
    name: 'Stitched Ivory Silk-Cotton Suit Set',
    category: 'stitched-suits',
    categoryLabel: 'Stitched Suit · Summer Collection',
    price: 3490,
    originalPrice: 4200,
    isBestSeller: true,
    isFeatured: true,
    imageKey: 'apparel',
    imageFocusClass: 'object-[32%_46%] scale-[1.12]',
    variants: ['XS', 'S', 'M', 'L', 'XL'],
    materialNote: 'Stitched 3-Piece Suit · Summer Collection · Demo Listing',
    description:
      'Breathable ready-to-wear stitched suit paired with tailored trousers and an airy patterned dupatta for warm-weather elegance.',
  },
  {
    id: 'anokha-stitched-suit-winter',
    name: 'Stitched Warm Pashmina-Touch Winter Suit',
    category: 'stitched-suits',
    categoryLabel: 'Stitched Suit · Winter Collection',
    price: 4290,
    originalPrice: 5100,
    isFeatured: true,
    imageKey: 'hero',
    imageFocusClass: 'object-[76%_42%] scale-[1.22]',
    variants: ['S', 'M', 'L', 'XL'],
    materialNote: 'Stitched Winter Suit · Warm Weave · Demo Listing',
    description:
      'Tailored winter stitched suit crafted in a soft, cosy wool-blend weave with a matching warm wrap dupatta for crisp evenings.',
  },
  {
    id: 'anokha-unstitched-suit-summer',
    name: 'Unstitched Cotton-Linen Summer Suit',
    category: 'unstitched-suits',
    categoryLabel: 'Unstitched Suit · Summer Collection',
    price: 2490,
    originalPrice: 2990,
    isBestSeller: true,
    isFeatured: true,
    imageKey: 'atelier',
    imageFocusClass: 'object-center',
    variants: ['2.5m Kurta + 2.5m Bottom + Dupatta'],
    materialNote: 'Unstitched 3-Piece Suit · Summer Collection · Demo Listing',
    description:
      'Light and airy unstitched cotton-linen suit material crafted for custom tailoring across effortless summer daytime wear.',
  },
  {
    id: 'anokha-unstitched-suit-winter',
    name: 'Unstitched Wool-Blend Winter Suit Set',
    category: 'unstitched-suits',
    categoryLabel: 'Unstitched Suit · Winter Collection',
    price: 3290,
    originalPrice: 3950,
    isFeatured: true,
    imageKey: 'gift',
    imageFocusClass: 'object-[36%_50%] scale-[1.12]',
    variants: ['Unstitched Suit Fabric + Warm Shawl'],
    materialNote: 'Unstitched Winter Suit · Shawl Included · Demo Listing',
    description:
      'Three-piece unstitched winter dress material in rich neutral tones, paired with a coordinated woven shawl dupatta.',
  },
  {
    id: 'anokha-semi-stitched-suit-festive',
    name: 'Semi-Stitched Festive Embroidered Suit',
    category: 'semi-stitched-suits',
    categoryLabel: 'Semi-Stitched Suit · Summer Collection',
    price: 3690,
    originalPrice: 4400,
    isBestSeller: true,
    isFeatured: true,
    imageKey: 'gift',
    imageFocusClass: 'object-center',
    variants: ['Free Size (Tailorable up to 44")'],
    materialNote: 'Semi-Stitched Suit · Summer Collection · Demo Listing',
    description:
      'Thoughtfully crafted semi-stitched suit with finished neckline detailing and custom-fit panels for a bespoke boutique silhouette.',
  },
  {
    id: 'anokha-semi-stitched-suit-winter',
    name: 'Semi-Stitched Zari-Border Winter Suit',
    category: 'semi-stitched-suits',
    categoryLabel: 'Semi-Stitched Suit · Winter Collection',
    price: 4150,
    originalPrice: 4890,
    isFeatured: true,
    imageKey: 'apparel',
    imageFocusClass: 'object-[82%_56%] scale-[1.24]',
    variants: ['Free Size (Tailorable up to 44")'],
    materialNote: 'Semi-Stitched Suit · Winter Collection · Demo Listing',
    description:
      'Plush semi-stitched winter ensemble accented with muted gold borders and an unstitched bottom ready for personalized tailoring.',
  },
  // 4 New Arrivals
  {
    id: 'anokha-new-stitched-saree',
    name: 'Stitched Draped Festive Silk Saree',
    category: 'sarees',
    categoryLabel: 'Stitched Saree · Summer Collection',
    price: 4790,
    isNewArrival: true,
    imageKey: 'hero',
    imageFocusClass: 'object-[48%_45%] scale-[1.08]',
    variants: ['S', 'M', 'L', 'XL'],
    materialNote: 'Pre-Pleated Stitched Saree · Demo Listing',
    description:
      'Modern stitched saree with crisp pleated falls and an understated border, ready to wear for celebrations and family gatherings.',
  },
  {
    id: 'anokha-new-unstitched-summer-suit',
    name: 'Unstitched Mulmul Summer Suit Set',
    category: 'unstitched-suits',
    categoryLabel: 'Unstitched Suit · Summer Collection',
    price: 2290,
    isNewArrival: true,
    imageKey: 'atelier',
    imageFocusClass: 'object-[32%_56%] scale-[1.05]',
    variants: ['Unstitched 3-Piece Set'],
    materialNote: 'Breathable Summer Mulmul · Demo Listing',
    description:
      'Soft unbleached cotton mulmul unstitched suit fabric with hand-finished edges for cool, all-day summer tailoring.',
  },
  {
    id: 'anokha-new-semi-stitched-suit',
    name: 'Semi-Stitched Winter Silk-Stole Suit',
    category: 'semi-stitched-suits',
    categoryLabel: 'Semi-Stitched Suit · Winter Collection',
    price: 3590,
    isNewArrival: true,
    imageKey: 'gift',
    imageFocusClass: 'object-[58%_54%] scale-[1.18]',
    variants: ['Free Size Semi-Stitched'],
    materialNote: 'Semi-Stitched · Winter Collection · Demo Listing',
    description:
      'Warm semi-stitched winter kurta panel paired with a luminous champagne-toned silk-blend stole dupatta.',
  },
  {
    id: 'anokha-new-stitched-cotton-suit',
    name: 'Stitched Daily-Elegance Cotton Suit',
    category: 'stitched-suits',
    categoryLabel: 'Stitched Suit · Summer Collection',
    price: 2950,
    isNewArrival: true,
    imageKey: 'apparel',
    imageFocusClass: 'object-[60%_38%] scale-[1.12]',
    variants: ['XS', 'S', 'M', 'L', 'XL'],
    materialNote: 'Ready-to-Wear Stitched Suit · Demo Listing',
    description:
      'Cleanly tailored everyday stitched cotton suit in serene ivory tones, finished for effortless daily styling.',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'curated',
    title: 'Carefully Curated Collections',
    description:
      'Stitched & unstitched sarees along with stitched, unstitched, and semi-stitched suits selected for enduring seasonal style.',
    iconName: 'compass',
  },
  {
    id: 'quality',
    title: 'Quality-Focused Selection',
    description:
      'Thoughtful attention to breathable summer weaves, warm winter fabrics, and balanced tailoring finishes.',
    iconName: 'gem',
  },
  {
    id: 'convenient',
    title: 'Convenient Shopping Experience',
    description:
      'Intuitive category discovery across summer and winter edits, clear quick-view options, and an effortless bag flow.',
    iconName: 'shopping-bag',
  },
  {
    id: 'customer-first',
    title: 'Customer-First Approach',
    description:
      'Welcoming boutique hospitality in Kanker Khera, Meerut with open 24-hour accessibility and personal guidance.',
    iconName: 'heart-handshake',
  },
];

export const TESTIMONIALS: DemoTestimonial[] = [
  {
    id: 'demo-review-1',
    quote:
      'The stitched Chanderi saree drapes effortlessly in minutes. Every detail, from the quiet border finish to the summer-friendly weave, feels thoughtfully chosen.',
    authorName: 'Aanya M.',
    city: 'Meerut',
    collectionPurchased: 'Stitched & Unstitched Sarees',
    demoLabel: 'Illustrative Demo Review',
  },
  {
    id: 'demo-review-2',
    quote:
      'Being able to compare stitched, unstitched, and semi-stitched suits side by side made picking both summer and winter outfits simple and clear.',
    authorName: 'Ritika S.',
    city: 'New Delhi',
    collectionPurchased: 'Semi-Stitched Suits',
    demoLabel: 'Illustrative Demo Review',
  },
  {
    id: 'demo-review-3',
    quote:
      'Loved the unstitched cotton-linen summer suit fabric—refined textures, clean presentation, and zero visual clutter.',
    authorName: 'Meera K.',
    city: 'Ghaziabad',
    collectionPurchased: 'Unstitched Suits',
    demoLabel: 'Illustrative Demo Review',
  },
];

export const SUPPORT_TOPICS: Record<string, SupportTopic> = {
  faqs: {
    id: 'faqs',
    title: 'Frequently Asked Questions (Demo Preview)',
    summary:
      'Illustrative placeholder guidance demonstrating how Anokha Collection presents product and sizing answers.',
    details: [
      'Product Range: Featuring stitched and unstitched sarees along with stitched, unstitched, and semi-stitched suits across summer and winter collections.',
      'Sizing & Tailoring: Ready-to-wear stitched pieces offer XS–XL sizing, while unstitched and semi-stitched sets allow custom tailoring.',
      'Direct Inquiries: Call +91 63999 75511 or visit our Kanker Khera, Meerut boutique (Open 24 Hours).',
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
