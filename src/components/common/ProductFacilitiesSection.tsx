/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Badge } from '../ui/Badge';
import { Heading } from '../ui/Heading';
import { ProductSectionImage } from './ProductBenefitsSection';

export interface ProductFacilityItem {
  id: string;
  name: string;
  icon: React.ReactNode;
}

export interface ProductFacilitiesSectionProps {
  idPrefix: string;
  badge: string;
  heading: string;
  subtitle: string;
  image: ProductSectionImage;
  items: ProductFacilityItem[];
}

export default function ProductFacilitiesSection({
  idPrefix,
  badge,
  heading,
  subtitle,
  image,
  items,
}: ProductFacilitiesSectionProps) {
  const hasOddTrailingItem = items.length % 2 === 1;

  return (
    <section
      className="w-full py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand-white)] border-b border-[var(--color-border)]"
      id={`${idPrefix}-facilities`}
      aria-labelledby={`${idPrefix}-facilities-heading`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col">
            <div className="mb-4 sm:mb-5">
              <Badge variant="dark" id={`${idPrefix}-facilities-badge`}>
                {badge}
              </Badge>
            </div>
            <Heading
              level={2}
              id={`${idPrefix}-facilities-heading`}
              className="text-[var(--color-brand-charcoal)] mb-4 [text-wrap:balance]"
            >
              {heading}
            </Heading>
            <p className="brand-text-3xl text-[var(--color-brand-gray-600)] mb-6 sm:mb-8">
              {subtitle}
            </p>

            <div className="w-full rounded-[var(--radius-2xl)] overflow-hidden border border-[var(--color-border)] bg-[var(--brand-bg-cream)] shadow-[var(--shadow-sm)]">
              <div className="aspect-[16/9] w-full relative">
                <img
                  src={image.src}
                  srcSet={image.srcSet}
                  sizes={image.sizes}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          <div
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-[var(--space-md)]"
            id={`${idPrefix}-facilities-grid`}
          >
            {items.map((facility, idx) => (
              <div
                key={facility.id}
                id={`${idPrefix}-facility-item-${facility.id}`}
                className={`flex items-center gap-3.5 bg-[var(--brand-bg-cream)] border border-[var(--color-border)] rounded-[var(--radius-xl)] px-5 py-4 ${
                  hasOddTrailingItem && idx === items.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="w-9 h-9 rounded-[var(--radius-lg)] bg-[var(--color-brand-white)] border border-[var(--color-border)] flex items-center justify-center shrink-0">
                  {facility.icon}
                </div>
                <span className="brand-text-2xl-medium text-[var(--color-brand-charcoal)]">
                  {facility.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
