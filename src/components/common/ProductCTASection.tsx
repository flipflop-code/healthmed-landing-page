/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Heading } from '../ui/Heading';
import { Button } from '../ui/Button';
import { ProductHeroCTAs } from './ProductHeroSection';

export interface ProductRelatedLink {
  label: string;
  href: string;
}

export interface ProductCTASectionProps {
  idPrefix: string;
  heading: string;
  paragraphs: string[];
  ctas: ProductHeroCTAs;
  relatedLinks: ProductRelatedLink[];
}

export default function ProductCTASection({
  idPrefix,
  heading,
  paragraphs,
  ctas,
  relatedLinks,
}: ProductCTASectionProps) {
  return (
    <section
      className="w-full py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--brand-bg-cream)]"
      id={`${idPrefix}-bottom-cta`}
      aria-labelledby={`${idPrefix}-cta-heading`}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className="relative bg-[var(--color-brand-blue-900)] text-[var(--color-brand-white)] py-10 px-5 sm:py-14 sm:px-8 md:py-20 md:px-12 rounded-[var(--radius-2xl)] overflow-hidden shadow-[var(--shadow-xl)] border border-white/10"
          id={`${idPrefix}-cta-banner`}
        >
          <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-sky-500/10 rounded-full filter blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[320px] h-[320px] bg-[var(--color-accent)]/15 rounded-full filter blur-[100px] pointer-events-none" />

          <div className="relative z-10 text-center max-w-3xl mx-auto flex flex-col items-center">
            <Heading
              level={2}
              id={`${idPrefix}-cta-heading`}
              className="text-[var(--color-brand-white)] mb-4 sm:mb-6 [text-wrap:balance]"
            >
              {heading}
            </Heading>

            <div className="space-y-3 mb-8 sm:mb-10" id={`${idPrefix}-cta-copy`}>
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="brand-text-2xl text-[var(--color-brand-blue-100)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
              id={`${idPrefix}-cta-actions`}
            >
              <Button
                variant="primary"
                href={ctas.demoHref}
                id={`${idPrefix}-cta-btn-demo`}
                className="gap-2 whitespace-nowrap shrink-0"
              >
                {ctas.demoLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                variant="secondary"
                href={ctas.chatHref}
                target="_blank"
                rel="noopener noreferrer"
                id={`${idPrefix}-cta-btn-chat`}
                className="gap-2 bg-[var(--color-brand-white)] text-[var(--color-brand-charcoal)] hover:bg-[var(--color-brand-gray-100)] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {ctas.chatLabel}
              </Button>

              <Button
                variant="outline"
                href={ctas.contactHref}
                id={`${idPrefix}-cta-btn-contact`}
                className="text-[var(--color-brand-white)] border-white/40 hover:border-white hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                {ctas.contactLabel}
              </Button>
            </div>

            {/* Related Platform Cross-Links */}
            <nav
              aria-label="Related healthcare software solutions"
              id={`${idPrefix}-related-links`}
              className="w-full mt-10 pt-8 border-t border-white/15 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
            >
              {relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="inline-flex items-center gap-2 brand-text-xl-medium text-[var(--color-brand-blue-100)] hover:text-[var(--color-brand-white)] transition-colors duration-200 no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-white)] rounded-[var(--radius-sm)] px-1 py-0.5"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
