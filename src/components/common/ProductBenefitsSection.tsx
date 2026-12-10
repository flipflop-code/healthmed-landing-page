/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Badge } from '../ui/Badge';
import { Heading } from '../ui/Heading';

export interface ProductBenefitCardItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ProductSectionImage {
  src: string;
  srcSet: string;
  sizes: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductBenefitsSectionProps {
  idPrefix: string;
  badge: string;
  heading: string;
  subtitle: string;
  image: ProductSectionImage;
  items: ProductBenefitCardItem[];
}

export default function ProductBenefitsSection({
  idPrefix,
  badge,
  heading,
  subtitle,
  image,
  items,
}: ProductBenefitsSectionProps) {
  return (
    <section
      className="w-full py-12 sm:py-16 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--brand-bg-cream)] border-b border-[var(--color-border)]"
      id={`${idPrefix}-benefits`}
      aria-labelledby={`${idPrefix}-benefits-heading`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Heading, Intro & Real Coordination Image */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="mb-4 sm:mb-5">
              <Badge variant="dark" id={`${idPrefix}-benefits-badge`}>
                {badge}
              </Badge>
            </div>
            <Heading
              level={2}
              id={`${idPrefix}-benefits-heading`}
              className="text-[var(--color-brand-charcoal)] mb-4 sm:mb-5 [text-wrap:balance]"
            >
              {heading}
            </Heading>
            <p
              className="brand-text-2xl text-[var(--color-brand-gray-600)] mb-6 sm:mb-8"
              id={`${idPrefix}-benefits-subtitle`}
            >
              {subtitle}
            </p>

            <div className="w-full rounded-[var(--radius-2xl)] overflow-hidden border border-[var(--color-border-subtle)] bg-[var(--color-brand-white)] shadow-[var(--shadow-sm)]">
              <div className="aspect-[4/3] w-full relative">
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

          {/* Right Column: Benefits Cards */}
          <div
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-[var(--space-lg)]"
            id={`${idPrefix}-benefits-grid`}
          >
            {items.map((benefit) => (
              <div
                key={benefit.id}
                id={`${idPrefix}-benefit-card-${benefit.id}`}
                className="bg-[var(--color-brand-white)] border border-[var(--color-border-subtle)] rounded-[var(--radius-2xl)] p-6 sm:p-[var(--space-xl)] flex flex-col justify-start"
              >
                <div className="w-10 h-10 rounded-[var(--radius-lg)] bg-[var(--color-brand-blue-100)] flex items-center justify-center mb-4 shrink-0">
                  {benefit.icon}
                </div>
                <h3 className="brand-text-4xl-medium text-[var(--color-brand-charcoal)] mb-2.5">
                  {benefit.title}
                </h3>
                <p className="brand-text-xl text-[var(--color-brand-gray-600)]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
