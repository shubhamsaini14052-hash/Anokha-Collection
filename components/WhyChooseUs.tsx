import React from 'react';
import { Compass, Gem, ShoppingBag, HeartHandshake } from 'lucide-react';
import { BENEFITS, type BenefitItem } from '@/lib/catalog';

function renderBenefitIcon(name: BenefitItem['iconName']) {
  const iconProps = {
    className: 'w-5 h-5 text-[#B59A70]',
    strokeWidth: 1.5,
  };
  switch (name) {
    case 'compass':
      return <Compass {...iconProps} />;
    case 'gem':
      return <Gem {...iconProps} />;
    case 'shopping-bag':
      return <ShoppingBag {...iconProps} />;
    case 'heart-handshake':
      return <HeartHandshake {...iconProps} />;
  }
}

export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-anokha-heading"
      className="py-16 sm:py-24 px-6 sm:px-8 lg:px-12 bg-[#F8F6F1]"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="max-w-xl mb-12">
          <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A6443] font-medium mb-2">
            The Anokha Standard
          </p>
          <h2
            id="why-anokha-heading"
            className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-normal text-[#111111]"
          >
            Why Choose Anokha Collection
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {BENEFITS.map((benefit, index) => (
            <div
              key={benefit.id}
              className="pt-6 border-t border-[#111111]/15 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="w-10 h-10 bg-[#EDE5D8]/70 border border-[#111111]/10 inline-flex items-center justify-center">
                  {renderBenefitIcon(benefit.iconName)}
                </span>
                <span className="font-serif text-lg text-[#7A6443] tabular-nums">
                  0{index + 1}
                </span>
              </div>

              <h3 className="font-serif text-xl font-medium text-[#111111] leading-snug">
                {benefit.title}
              </h3>

              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#252525]/85">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
