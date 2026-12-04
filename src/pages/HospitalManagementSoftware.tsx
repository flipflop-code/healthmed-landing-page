/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  UserPlus,
  Stethoscope,
  BedDouble,
  Receipt,
  Pill,
  FlaskConical,
  Package,
  Users,
  BarChart3,
  Layers,
  Zap,
  HeartHandshake,
  Eye,
  TrendingUp,
  Workflow,
  Hospital,
  Building2,
  HeartPulse,
  Bed,
  Clock,
  Network,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SEO from '../components/ui/SEO';
import { Badge } from '../components/ui/Badge';
import { Heading } from '../components/ui/Heading';
import { Button } from '../components/ui/Button';
import FAQ from '../components/common/FAQ';
import {
  hospitalManagementSEO,
  hospitalManagementHero,
  hospitalSolutionsSection,
  hospitalBenefitsSection,
  hospitalFacilitiesSection,
  hospitalManagementFAQs,
  hospitalBottomCTA,
  hospitalManagementSchema,
  HMISSolutionItem,
  HMISBenefitIconName,
  HMISFacilityIconName,
} from '../data/hospitalManagementSoftware';
// @ts-expect-error - image asset type declaration may be missing
import hmsHero4x3_480 from '../assets/images/hms_hero_4x3_480.webp';
// @ts-expect-error - image asset type declaration may be missing
import hmsHero4x3_768 from '../assets/images/hms_hero_4x3_768.webp';
// @ts-expect-error - image asset type declaration may be missing
import hmsHero4x3_900 from '../assets/images/hms_hero_4x3_900.webp';

function SolutionIcon({ name }: { name: HMISSolutionItem['iconName'] }) {
  const iconClass = 'h-6 w-6 text-[var(--color-primary)]';
  switch (name) {
    case 'user-plus':
      return <UserPlus className={iconClass} strokeWidth={2} />;
    case 'stethoscope':
      return <Stethoscope className={iconClass} strokeWidth={2} />;
    case 'bed-double':
      return <BedDouble className={iconClass} strokeWidth={2} />;
    case 'receipt':
      return <Receipt className={iconClass} strokeWidth={2} />;
    case 'pill':
      return <Pill className={iconClass} strokeWidth={2} />;
    case 'flask':
      return <FlaskConical className={iconClass} strokeWidth={2} />;
    case 'package':
      return <Package className={iconClass} strokeWidth={2} />;
    case 'users':
      return <Users className={iconClass} strokeWidth={2} />;
    case 'bar-chart':
      return <BarChart3 className={iconClass} strokeWidth={2} />;
  }
}

function BenefitIcon({ name }: { name: HMISBenefitIconName }) {
  const iconClass = 'h-6 w-6 text-[var(--color-primary)] shrink-0';
  switch (name) {
    case 'layers':
      return <Layers className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'zap':
      return <Zap className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'heart-handshake':
      return <HeartHandshake className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'eye':
      return <Eye className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={iconClass} strokeWidth={2} aria-hidden="true" />;
  }
}

function FacilityIcon({ name }: { name: HMISFacilityIconName }) {
  const iconClass = 'h-5 w-5 text-[var(--color-primary)]';
  switch (name) {
    case 'hospital':
      return <Hospital className={iconClass} strokeWidth={2} />;
    case 'building-2':
      return <Building2 className={iconClass} strokeWidth={2} />;
    case 'heart-pulse':
      return <HeartPulse className={iconClass} strokeWidth={2} />;
    case 'bed':
      return <Bed className={iconClass} strokeWidth={2} />;
    case 'clock':
      return <Clock className={iconClass} strokeWidth={2} />;
    case 'network':
      return <Network className={iconClass} strokeWidth={2} />;
  }
}

export default function HospitalManagementSoftware() {
  return (
    <div
      className="bg-[var(--brand-bg-cream)] flex flex-col min-h-screen"
      id="hms-page-root"
    >
      <SEO
        title={hospitalManagementSEO.title}
        description={hospitalManagementSEO.description}
        canonicalUrl={hospitalManagementSEO.canonicalUrl}
        schema={hospitalManagementSchema}
      />

      <Navbar />

      <main className="flex-grow">
        {/* SECTION 1: HERO */}
        <section
          className="w-full pt-[var(--space-xl)] pb-[var(--space-2xl)] sm:pt-[var(--space-2xl)] sm:pb-[var(--spacing-5xl)] md:pt-[var(--spacing-4xl)] md:pb-[var(--spacing-6xl)] px-[var(--space-md)] sm:px-[var(--space-lg)] lg:px-[var(--space-xl)] bg-[var(--brand-bg-cream)] border-b border-[var(--color-border)] overflow-hidden"
          id="hms-hero"
          aria-labelledby="hms-hero-heading"
        >
          <div className="max-w-[var(--container-max-width)] mx-auto">
            <div className="max-w-[var(--container-lg)] mx-auto text-center flex flex-col items-center">
              <Badge
                variant="page"
                id="hms-hero-badge"
                className="mb-[var(--space-md)] sm:mb-[var(--space-lg)]"
              >
                {hospitalManagementHero.badge}
              </Badge>

              <Heading
                level={1}
                id="hms-hero-heading"
                className="text-[var(--color-brand-charcoal)] mb-[var(--space-md)] sm:mb-[var(--space-lg)]"
              >
                Hospital Management Software{' '}
                <span className="italic text-[var(--color-brand-gray-700)] block mt-[var(--space-xs)]">
                  to Streamline Hospital Operations
                </span>
              </Heading>

              <p
                className="brand-text-4xl text-[var(--color-primary)] mb-[var(--space-md)] sm:mb-[var(--space-lg)]"
                id="hms-hero-tagline"
              >
                {hospitalManagementHero.tagline}
              </p>

              <div
                className="space-y-[var(--space-md)] mb-[var(--space-xl)] sm:mb-[var(--space-2xl)]"
                id="hms-hero-copy"
              >
                {hospitalManagementHero.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? 'brand-text-2xl text-[var(--color-brand-gray-800)]'
                        : 'brand-text-2xl text-[var(--color-brand-gray-600)]'
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Hero Actions */}
              <div
                className="flex flex-wrap items-center justify-center gap-[var(--space-sm-md)] sm:gap-[var(--space-md)] mb-[var(--space-2xl)] sm:mb-[var(--spacing-4xl)]"
                id="hms-hero-actions"
              >
                <Button
                  variant="primary"
                  href={hospitalManagementHero.ctas.demoHref}
                  id="hms-hero-btn-demo"
                  className="gap-[var(--space-sm)] whitespace-nowrap shrink-0"
                >
                  {hospitalManagementHero.ctas.demoLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button
                  variant="secondary"
                  href={hospitalManagementHero.ctas.chatHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hms-hero-btn-chat"
                  className="gap-[var(--space-sm)] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {hospitalManagementHero.ctas.chatLabel}
                </Button>

                <Button
                  variant="outline"
                  href={hospitalManagementHero.ctas.contactHref}
                  id="hms-hero-btn-contact"
                  className="hover:border-[var(--color-brand-charcoal)] hover:bg-[var(--color-surface-hover)] whitespace-nowrap shrink-0"
                >
                  {hospitalManagementHero.ctas.contactLabel}
                </Button>
              </div>
            </div>

            {/* Bottom Hero Visual Container */}
            <div
              className="bg-[var(--color-brand-white)] p-[var(--space-sm)] sm:p-[var(--space-sm-md)] rounded-[var(--radius-3xl)] border border-[var(--color-border)] shadow-[var(--shadow-xl)] max-w-[var(--container-xl)] mx-auto"
              id="hms-hero-image-block"
            >
              <div className="relative w-full aspect-[4/3] md:aspect-[16/10] rounded-[var(--radius-2xl)] overflow-hidden bg-[var(--color-brand-blue-50)]">
                <picture className="block w-full h-full">
                  <source
                    media="(max-width: 767px)"
                    srcSet={`${hmsHero4x3_480} 480w, ${hmsHero4x3_768} 768w`}
                    sizes="94vw"
                    type="image/webp"
                  />
                  <img
                    src={hmsHero4x3_900}
                    srcSet={`${hmsHero4x3_768} 768w, ${hmsHero4x3_900} 900w`}
                    sizes="(max-width: 1280px) 92vw, 1152px"
                    alt="Doctor and healthcare coordinator managing hospital operations on a digital workstation in a modern multi-speciality hospital"
                    width={900}
                    height={675}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </picture>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: COMPLETE HOSPITAL MANAGEMENT SOLUTIONS */}
        <section
          className="w-full py-12 sm:py-16 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand-white)] border-b border-[var(--color-border)]"
          id="hms-solutions"
          aria-labelledby="hms-solutions-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 md:mb-20 flex flex-col items-center">
              <Badge variant="dark" id="hms-solutions-badge" className="mb-4 sm:mb-5">
                {hospitalSolutionsSection.badge}
              </Badge>
              <Heading
                level={2}
                id="hms-solutions-heading"
                className="text-[var(--color-brand-charcoal)] mb-4 sm:mb-5"
              >
                {hospitalSolutionsSection.heading}
              </Heading>
              <p
                className="brand-text-3xl text-[var(--color-brand-gray-600)] max-w-2xl"
                id="hms-solutions-subtitle"
              >
                {hospitalSolutionsSection.subtitle}
              </p>
            </div>

            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-[var(--space-lg)]"
              id="hms-solutions-grid"
            >
              {hospitalSolutionsSection.items.map((item) => (
                <article
                  key={item.id}
                  id={`hms-solution-card-${item.id}`}
                  className="bg-[var(--color-brand-gray-50)] border border-[var(--color-border)] rounded-[var(--radius-2xl)] p-6 sm:p-[var(--space-xl)] flex flex-col justify-start transition-all duration-200 hover:bg-[var(--color-brand-white)] hover:border-[var(--color-border-subtle)] hover:shadow-[var(--shadow-card)]"
                >
                  <div className="w-12 h-12 rounded-[var(--radius-xl)] bg-[var(--color-brand-blue-100)] flex items-center justify-center mb-5 shrink-0">
                    <SolutionIcon name={item.iconName} />
                  </div>
                  <h3 className="brand-text-4xl-medium text-[var(--color-brand-charcoal)] mb-3">
                    {item.title}
                  </h3>
                  <p className="brand-text-xl text-[var(--color-brand-gray-600)]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: WHY CHOOSE OUR HOSPITAL MANAGEMENT SOFTWARE */}
        <section
          className="w-full py-12 sm:py-16 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--brand-bg-cream)] border-b border-[var(--color-border)]"
          id="hms-benefits"
          aria-labelledby="hms-benefits-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 md:mb-20 flex flex-col items-center">
              <Badge variant="dark" id="hms-benefits-badge" className="mb-4 sm:mb-5">
                {hospitalBenefitsSection.badge}
              </Badge>
              <Heading
                level={2}
                id="hms-benefits-heading"
                className="text-[var(--color-brand-charcoal)] mb-4 sm:mb-5"
              >
                {hospitalBenefitsSection.heading}
              </Heading>
              <p
                className="brand-text-3xl text-[var(--color-brand-gray-600)] max-w-2xl"
                id="hms-benefits-subtitle"
              >
                {hospitalBenefitsSection.subtitle}
              </p>
            </div>

            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-[var(--space-lg)]"
              id="hms-benefits-grid"
            >
              {hospitalBenefitsSection.items.map((benefit) => (
                <div
                  key={benefit.id}
                  id={`hms-benefit-card-${benefit.id}`}
                  className="bg-[var(--color-brand-white)] border border-[var(--color-border-subtle)] rounded-[var(--radius-2xl)] p-6 sm:p-[var(--space-xl)] shadow-[var(--shadow-sm)] flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <BenefitIcon name={benefit.iconName} />
                    <h3 className="brand-text-4xl-medium text-[var(--color-brand-charcoal)]">
                      {benefit.title}
                    </h3>
                  </div>
                  <p className="brand-text-xl text-[var(--color-brand-gray-600)]">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: DESIGNED FOR DIFFERENT HEALTHCARE FACILITIES */}
        <section
          className="w-full py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand-white)] border-b border-[var(--color-border)]"
          id="hms-facilities"
          aria-labelledby="hms-facilities-heading"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 flex flex-col items-center">
              <Badge variant="dark" id="hms-facilities-badge" className="mb-4 sm:mb-5">
                {hospitalFacilitiesSection.badge}
              </Badge>
              <Heading
                level={2}
                id="hms-facilities-heading"
                className="text-[var(--color-brand-charcoal)] mb-4"
              >
                {hospitalFacilitiesSection.heading}
              </Heading>
              <p className="brand-text-3xl text-[var(--color-brand-gray-600)]">
                {hospitalFacilitiesSection.subtitle}
              </p>
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-[var(--space-md)]"
              id="hms-facilities-grid"
            >
              {hospitalFacilitiesSection.items.map((facility) => (
                <div
                  key={facility.id}
                  id={`hms-facility-item-${facility.id}`}
                  className="flex items-center gap-3.5 bg-[var(--brand-bg-cream)] border border-[var(--color-border)] rounded-[var(--radius-xl)] px-5 py-4"
                >
                  <div className="w-9 h-9 rounded-[var(--radius-lg)] bg-[var(--color-brand-white)] border border-[var(--color-border)] flex items-center justify-center shrink-0">
                    <FacilityIcon name={facility.iconName} />
                  </div>
                  <span className="brand-text-2xl-medium text-[var(--color-brand-charcoal)]">
                    {facility.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: FREQUENTLY ASKED QUESTIONS */}
        <FAQ
          id="hms-faq-section"
          className="w-full py-12 sm:py-16 md:py-28 bg-[var(--brand-bg-cream)] border-b border-[var(--color-border)] overflow-hidden"
          headerId="hms-faq-header"
          badge="FAQ"
          badgeId="hms-faq-badge"
          headingId="hms-faq-heading"
          title="Frequently Asked Questions"
          accordionId="hms-faq-accordion"
          items={hospitalManagementFAQs}
          alwaysRenderAnswers
        />

        {/* SECTION 6: BOTTOM CONVERSION CTA */}
        <section
          className="w-full py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--brand-bg-cream)]"
          id="hms-bottom-cta"
          aria-labelledby="hms-cta-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div
              className="relative bg-[var(--color-brand-blue-900)] text-[var(--color-brand-white)] py-10 px-5 sm:py-14 sm:px-8 md:py-20 md:px-12 rounded-[var(--radius-2xl)] overflow-hidden shadow-[var(--shadow-xl)] border border-white/10"
              id="hms-cta-banner"
            >
              <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-sky-500/10 rounded-full filter blur-[100px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[320px] h-[320px] bg-[var(--color-accent)]/15 rounded-full filter blur-[100px] pointer-events-none" />

              <div className="relative z-10 text-center max-w-3xl mx-auto flex flex-col items-center">
                <Heading
                  level={2}
                  id="hms-cta-heading"
                  className="text-[var(--color-brand-white)] mb-4 sm:mb-6"
                >
                  {hospitalBottomCTA.heading}
                </Heading>

                <div className="space-y-3 mb-8 sm:mb-10" id="hms-cta-copy">
                  {hospitalBottomCTA.paragraphs.map((paragraph, index) => (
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
                  id="hms-cta-actions"
                >
                  <Button
                    variant="primary"
                    href={hospitalManagementHero.ctas.demoHref}
                    id="hms-cta-btn-demo"
                    className="gap-2"
                  >
                    {hospitalManagementHero.ctas.demoLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="secondary"
                    href={hospitalManagementHero.ctas.chatHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="hms-cta-btn-chat"
                    className="gap-2 bg-[var(--color-brand-white)] text-[var(--color-brand-charcoal)] hover:bg-[var(--color-brand-gray-100)]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {hospitalManagementHero.ctas.chatLabel}
                  </Button>

                  <Button
                    variant="outline"
                    href={hospitalManagementHero.ctas.contactHref}
                    id="hms-cta-btn-contact"
                    className="text-[var(--color-brand-white)] border-white/40 hover:border-white hover:bg-white/10"
                  >
                    {hospitalManagementHero.ctas.contactLabel}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
