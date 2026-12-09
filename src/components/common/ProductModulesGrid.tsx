/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Badge } from '../ui/Badge';
import { Heading } from '../ui/Heading';

export interface ProductModuleCardItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ProductModulesGridProps {
  sectionId: string;
  badgeId: string;
  headingId: string;
  subtitleId: string;
  gridId: string;
  cardIdPrefix: string;
  badge: string;
  heading: string;
  subtitle: string;
  items: ProductModuleCardItem[];
}

export default function ProductModulesGrid({
  sectionId,
  badgeId,
  headingId,
  subtitleId,
  gridId,
  cardIdPrefix,
  badge,
  heading,
  subtitle,
  items,
}: ProductModulesGridProps) {
  const hasSingleTrailingDesktopItem = items.length % 3 === 1;

  return (
    <section
      className="w-full py-12 sm:py-16 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand-white)] border-b border-[var(--color-border)]"
      id={sectionId}
      aria-labelledby={headingId}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-14 md:mb-16 pb-8 border-b border-[var(--color-border)]">
          <div className="lg:col-span-7">
            <Badge variant="dark" id={badgeId} className="mb-4 sm:mb-5">
              {badge}
            </Badge>
            <Heading
              level={2}
              id={headingId}
              className="text-[var(--color-brand-charcoal)] [text-wrap:balance]"
            >
              {heading}
            </Heading>
          </div>
          <div className="lg:col-span-5">
            <p
              className="brand-text-2xl text-[var(--color-brand-gray-600)]"
              id={subtitleId}
            >
              {subtitle}
            </p>
          </div>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--color-border)]"
          id={gridId}
        >
          {items.map((item, idx) => (
            <article
              key={item.id}
              id={`${cardIdPrefix}-${item.id}`}
              className={`border-r border-b border-[var(--color-border)] bg-[var(--color-brand-white)] p-6 sm:p-[var(--space-xl)] flex flex-col justify-between transition-colors duration-200 hover:bg-[var(--brand-bg-cream)] ${
                hasSingleTrailingDesktopItem && idx === items.length - 1
                  ? 'lg:col-span-3'
                  : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-sm font-medium tabular-nums text-[var(--color-primary-hover)]">
                    {item.number}
                  </span>
                  <div className="w-10 h-10 rounded-[var(--radius-lg)] bg-[var(--color-brand-blue-100)] flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                </div>
                <h3 className="brand-text-4xl-medium text-[var(--color-brand-charcoal)] mb-3">
                  {item.title}
                </h3>
                <p className="brand-text-xl text-[var(--color-brand-gray-600)]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
