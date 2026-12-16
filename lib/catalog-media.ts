import type { StaticImageData } from 'next/image';
import heroImg from '@/src/assets/images/hero_anokha_luxury_1797397565149.jpg';
import atelierImg from '@/src/assets/images/story_anokha_atelier_1797397563069.jpg';
import apparelImg from '@/src/assets/images/product_chanderi_apparel_1797397564939.jpg';
import jewelleryImg from '@/src/assets/images/product_brass_jewellery_1797397562284.jpg';
import homeImg from '@/src/assets/images/product_home_stoneware_1797397563669.jpg';
import giftImg from '@/src/assets/images/product_curated_giftset_1797397562766.jpg';
import type { ImageKey } from './catalog';

export const CATALOG_IMAGES: Record<
  ImageKey,
  { src: StaticImageData; alt: string }
> = {
  hero: {
    src: heroImg,
    alt: 'Anokha Collection luxury boutique interior featuring ivory linen drapery and a handloom silk tunic on travertine stone',
  },
  atelier: {
    src: atelierImg,
    alt: 'Handwoven ivory textile, hammered brass cuff, and speckled ceramic dish on warm travertine stone',
  },
  apparel: {
    src: apparelImg,
    alt: 'Ivory handloom Chanderi silk kurta set with subtle woven gold border on natural beige linen',
  },
  jewellery: {
    src: jewelleryImg,
    alt: 'Sculptural matte gold-plated brass crescent earrings with freshwater pearl drops on travertine stone',
  },
  home: {
    src: homeImg,
    alt: 'Fluted ivory ceramic stoneware vase paired with a brushed brass oval valet tray',
  },
  gift: {
    src: giftImg,
    alt: 'Warm linen keepsake gift box open to reveal a champagne silk stole and brushed brass bar necklace',
  },
};
