/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Heading } from '../ui/Heading';
import { Button } from '../ui/Button';

export interface ProductHeroImage {
  src: string;
  srcSet: string;
  sizes: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductHeroCTAs {
  demoLabel: string;
  demoHref: string;
  chatLabel: string;
  chatHref: string;
  contactLabel: string;
  contactHref: string;
}

export interface ProductHeroSectionProps {
  idPrefix: string;
  badge: string;
  headingPrefix: string;
  headingAccent: string;
  tagline: string;
  paragraphs: string[];
  overviewTitles: [string, string];
  ctas: ProductHeroCTAs;
  image: ProductHeroImage;
}

export default function ProductHeroSection({
  idPrefix,
  badge,
  headingPrefix,
  headingAccent,
  tagline,
  paragraphs,
  overviewTitles,
  ctas,
  image,
}: ProductHeroSectionProps) {
  return (
    <section
      className="w-full pt-[var(--space-lg)] pb-[var(--space-2xl)] sm:pt-[var(--space-xl)] sm:pb-[var(--space-3xl)] lg:pt-[var(--space-2xl)] lg:pb-[var(--spacing-5xl)] px-[var(--space-md)] sm:px-[var(--space-lg)] lg:px-[var(--space-xl)] bg-[var(--brand-bg-cream)] border-b border-[var(--color-border)] overflow-hidden"
      id={`${idPrefix}-hero`}
      aria-labelledby={`${idPrefix}-hero-heading`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Above-the-fold Split: Left Editorial Copy & Actions | Right Hero Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Badge, H1, Tagline, Lead Paragraph & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <Badge
              variant="dark"
              id={`${idPrefix}-hero-badge`}
              className="mb-3 sm:mb-4"
            >
              {badge}
            </Badge>

            <Heading
              level={1}
              id={`${idPrefix}-hero-heading`}
              className="!text-[clamp(2.125rem,3.4vw,3.375rem)] !leading-[1.08] text-[var(--color-brand-charcoal)] mb-3 sm:mb-4 [text-wrap:balance]"
            >
              {headingPrefix}{' '}
              <span className="italic text-[var(--color-brand-charcoal)] block mt-1">
                {headingAccent}
              </span>
            </Heading>

            <p
              className="brand-text-2xl-medium text-[var(--color-primary-hover)] mb-3 sm:mb-4 max-w-xl"
              id={`${idPrefix}-hero-tagline`}
            >
              {tagline}
            </p>

            <div id={`${idPrefix}-hero-copy`} className="mb-6 sm:mb-7 max-w-xl">
              <p className="brand-text-xl text-[var(--color-brand-gray-700)] leading-relaxed">
                {paragraphs[0]}
              </p>
            </div>

            {/* Hero Actions */}
            <div
              className="flex flex-wrap items-center gap-3"
              id={`${idPrefix}-hero-actions`}
            >
              <Button
                variant="primary"
                href={ctas.demoHref}
                id={`${idPrefix}-hero-btn-demo`}
                className="!py-3 !px-5 !text-[0.9375rem] gap-2 whitespace-nowrap shrink-0"
              >
                {ctas.demoLabel}
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Button>

              <Button
                variant="secondary"
                href={ctas.chatHref}
                target="_blank"
                rel="noopener noreferrer"
                id={`${idPrefix}-hero-btn-chat`}
                className="!py-3 !px-5 !text-[0.9375rem] gap-2 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                {ctas.chatLabel}
              </Button>

              <Button
                variant="outline"
                href={ctas.contactHref}
                id={`${idPrefix}-hero-btn-contact`}
                className="!py-3 !px-5 !text-[0.9375rem] hover:border-[var(--color-brand-charcoal)] hover:bg-[var(--color-brand-white)] whitespace-nowrap shrink-0"
              >
                {ctas.contactLabel}
              </Button>
            </div>
          </div>

          {/* Right Column: Clean Hero Photograph */}
          <div className="lg:col-span-6">
            <div
              className="relative w-full rounded-[var(--radius-2xl)] overflow-hidden shadow-[var(--shadow-xl)] border border-[var(--color-border)] bg-[var(--color-brand-white)]"
              id={`${idPrefix}-hero-image-block`}
            >
              <div className="aspect-[4/3] w-full relative">
                <img
                  src={image.src}
                  srcSet={image.srcSet}
                  sizes={image.sizes}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Structured Supporting Overview Band */}
        <div
          id={`${idPrefix}-hero-overview-band`}
          className="mt-8 sm:mt-10 lg:mt-12 pt-7 sm:pt-8 border-t border-[var(--color-border)] grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12"
        >
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-medium tabular-nums text-[var(--color-primary-hover)]">
                01
              </span>
              <h2 className="brand-text-2xl-medium text-[var(--color-brand-charcoal)]">
                {overviewTitles[0]}
              </h2>
            </div>
            <p className="brand-text-xl text-[var(--color-brand-gray-600)] leading-relaxed">
              {paragraphs[1]}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:border-l md:border-[var(--color-border)] md:pl-6 lg:pl-12">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-medium tabular-nums text-[var(--color-primary-hover)]">
                02
              </span>
              <h2 className="brand-text-2xl-medium text-[var(--color-brand-charcoal)]">
                {overviewTitles[1]}
              </h2>
            </div>
            <p className="brand-text-xl text-[var(--color-brand-gray-600)] leading-relaxed">
              {paragraphs[2]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
