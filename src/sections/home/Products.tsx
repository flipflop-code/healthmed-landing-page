/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Heading } from '../../components/ui/Heading';
import { Button } from '../../components/ui/Button';

export default function Products() {
  const cards = [
    {
      id: 'hmis',
      title: 'Hospital Management Software (HMIS)',
      paragraphs: [
        'Manage your hospital operations efficiently with HealthMed Hospital Management Software, also known as a Hospital Information Management System (HMIS). Our hospital management system connects essential hospital departments and workflows—including patient registration, appointments, electronic medical records, billing, pharmacy, laboratory services and reporting—through a unified digital platform.',
        'HealthMed helps hospital administrators improve operational visibility, streamline administrative activities and coordinate patient services more effectively.',
      ],
      imageBase: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&fm=webp',
      imageAlt: 'Hospital management software dashboard',
      ctaLabel: 'Explore Hospital Management Software',
      href: '/hospital-management-software',
    },
    {
      id: 'cms',
      title: 'Clinic Management Software',
      paragraphs: [
        'Simplify daily clinic operations with HealthMed Clinic Management Software. Manage patient registrations, appointments, consultation records, prescriptions, billing and medical histories through a connected clinic management platform.',
        'HealthMed helps doctors and clinic administrators spend less time on administrative work and more time focusing on patient care.',
      ],
      imageBase: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&fm=webp',
      imageAlt: 'Clinic management software dashboard',
      ctaLabel: 'Explore Clinic Management Software',
      href: '/contact?inquiry=demo&product=cms',
    },
    {
      id: 'lab',
      title: 'Laboratory Management Software',
      paragraphs: [
        'Improve diagnostic laboratory operations with HealthMed Laboratory Management Software. Manage test requests, sample tracking, test processing, report generation and diagnostic workflows through a centralised system.',
        'Designed as dedicated Diagnostic Laboratory Management Software, HealthMed helps diagnostic centres improve workflow coordination, reduce manual processes and manage laboratory information efficiently.',
      ],
      imageBase: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&fm=webp',
      imageAlt: 'Laboratory management software dashboard',
      ctaLabel: 'Explore Laboratory Management Software',
      href: '/contact?inquiry=demo&product=lab',
    },
    {
      id: 'emr',
      title: 'Electronic Medical Records (EMR/EHR) Software',
      paragraphs: [
        'Maintain organised digital patient records with HealthMed Electronic Medical Records Software. Manage patient medical histories, clinical documentation, diagnoses, prescriptions and consultation information through a structured digital record management system.',
        'Help healthcare professionals access relevant patient information and improve continuity of care.',
      ],
      imageBase: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&fm=webp',
      imageAlt: 'Electronic medical records software dashboard',
      ctaLabel: 'Explore EMR/EHR Software',
      href: '/contact?inquiry=demo&product=emr',
    },
  ];

  return (
    <section className="bg-[var(--color-background)] border-b border-[var(--color-brand-gray-100)] py-12 sm:py-16 md:py-28 overflow-hidden" id="products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-[var(--space-2xl)]">
          <div className="flex justify-center mb-4 sm:mb-5">
            <Badge variant="dark" id="products-badge">
              Products
            </Badge>
          </div>
          <p className="brand-text-7xl text-brand-charcoal" id="products-heading">
            Everything Healthcare Teams Need <br className="hidden sm:inline" />
            <span className="italic block mt-1 sm:mt-2">Connected in One Platform</span>
          </p>
          <p className="mt-4 sm:mt-5 text-brand-slate brand-text-3xl max-w-2xl mx-auto" id="products-description">
            HealthMed combines hospital, clinic, diagnostic laboratory, and electronic medical record workflows into one connected healthcare management ecosystem.
          </p>
        </div>

        {/* 2x2 Grid of Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 max-w-6xl mx-auto" id="products-grid">
          {cards.map((card) => (
            <article
              key={card.id}
              className="bg-[var(--color-surface)] border border-[var(--color-brand-gray-200)] p-4 sm:p-[20px] shadow-none hover:shadow-none transition-all duration-200 ease-out flex flex-col group"
              id={`product-${card.id}`}
            >
              
              {/* Product Card Image Banner */}
              <div className="overflow-hidden relative bg-[var(--color-surface-secondary)] mb-4 sm:mb-[var(--space-lg)] aspect-[16/10] w-full" id={`product-img-container-${card.id}`}>
                <img
                  src={`${card.imageBase}&w=600&h=375`}
                  srcSet={`${card.imageBase}&w=400&h=250 400w, ${card.imageBase}&w=600&h=375 600w, ${card.imageBase}&w=800&h=500 800w`}
                  sizes="(max-width: 767px) 92vw, 540px"
                  alt={card.imageAlt}
                  width={600}
                  height={375}
                  className="w-full h-full object-cover transition-transform duration-600 ease-[var(--transition-bezier-smooth)] group-hover:scale-[1.06]"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Product Info Block */}
              <div className="flex flex-col flex-grow justify-between" id={`product-info-${card.id}`}>
                <div>
                  <h2 className="brand-text-5xl text-[var(--color-brand-charcoal-dark)] mb-3" id={`product-title-${card.id}`}>
                    {card.title}
                  </h2>

                  <div className="space-y-3 mb-5">
                    {card.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx} className="brand-text-2xl text-[var(--color-text-muted)]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--color-border-subtle)] flex items-center justify-between">
                  <Button
                    variant="link"
                    href={card.href}
                    id={`product-link-${card.id}`}
                    className="gap-2"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Button>
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
