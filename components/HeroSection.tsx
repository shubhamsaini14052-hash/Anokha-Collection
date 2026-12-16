'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CATALOG_IMAGES } from '@/lib/catalog-media';

export default function HeroSection() {
  const heroMedia = CATALOG_IMAGES.hero;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#EDE5D8] min-h-[560px] sm:min-h-[640px] lg:min-h-[700px] flex items-center"
    >
      {/* Background Editorial Photography */}
      <Image
        src={heroMedia.src}
        alt={heroMedia.alt}
        fill
        priority
        quality={80}
        placeholder="blur"
        sizes="(max-width: 768px) 100vw, 1376px"
        referrerPolicy="no-referrer"
        className="object-cover object-[72%_center] sm:object-right"
      />

      {/* Contrast Scrim for WCAG AA Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#F8F6F1]/75 sm:bg-transparent sm:bg-gradient-to-r sm:from-[#F8F6F1]/96 sm:via-[#F8F6F1]/78 sm:to-transparent"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto w-full px-6 sm:px-8 lg:px-12 py-16 sm:py-24">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <h1 className="font-serif text-[clamp(2.5rem,4.5vw,4.15rem)] leading-[1.06] font-normal tracking-[-0.01em] text-[#111111] text-balance">
            Discover Your Own Kind of Beautiful.
          </h1>

          <p className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#252525] max-w-lg">
            Explore thoughtfully curated collections designed to bring elegance,
            individuality and timeless style into your everyday life.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#shop"
              className="inline-flex items-center justify-center gap-2.5 bg-[#111111] text-white px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#252525] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70] focus-visible:ring-offset-2"
            >
              <span>SHOP COLLECTION</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </a>

            <a
              href="#story"
              className="inline-flex items-center justify-center border border-[#111111]/40 bg-[#F8F6F1]/85 text-[#111111] px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase hover:border-[#111111] hover:bg-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59A70] focus-visible:ring-offset-2"
            >
              EXPLORE MORE
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
