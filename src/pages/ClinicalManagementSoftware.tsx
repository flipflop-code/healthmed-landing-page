/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import {
  UserCheck,
  CalendarClock,
  FileHeart,
  FilePenLine,
  ClipboardList,
  FlaskConical,
  HeartPulse,
  Stethoscope,
  BarChart3,
  FolderCheck,
  ClockArrowDown,
  Workflow,
  History,
  SlidersHorizontal,
  ShieldCheck,
  UserRound,
  Building2,
  HeartHandshake,
  BriefcaseMedical,
  Hospital,
  Microscope,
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
  clinicalManagementSEO,
  clinicalManagementHero,
  clinicalCapabilitiesSection,
  clinicalBenefitsSection,
  clinicalFacilitiesSection,
  clinicalManagementFAQs,
  clinicalBottomCTA,
  clinicalManagementSchema,
  CMSCapabilityIconName,
  CMSBenefitIconName,
  CMSFacilityIconName,
} from '../data/clinicalManagementSoftware';
// @ts-expect-error - image asset type declaration may be missing
import cmsHero4x3_480 from '../assets/images/cms_hero_4x3_480.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsHero4x3_768 from '../assets/images/cms_hero_4x3_768.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsHero4x3_1024 from '../assets/images/cms_hero_4x3_1024.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsBenefits4x3_480 from '../assets/images/cms_benefits_4x3_480.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsBenefits4x3_768 from '../assets/images/cms_benefits_4x3_768.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsBenefits4x3_900 from '../assets/images/cms_benefits_4x3_900.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsConsultation16x9_480 from '../assets/images/cms_consultation_16x9_480.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsConsultation16x9_768 from '../assets/images/cms_consultation_16x9_768.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsConsultation16x9_1024 from '../assets/images/cms_consultation_16x9_1024.webp';

function CapabilityIcon({ name }: { name: CMSCapabilityIconName }) {
  const iconClass = 'h-5 w-5 text-[var(--color-primary)] shrink-0';
  switch (name) {
    case 'user-check':
      return <UserCheck className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'calendar-clock':
      return <CalendarClock className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'file-heart':
      return <FileHeart className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'file-pen':
      return <FilePenLine className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'clipboard-list':
      return <ClipboardList className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'flask-conical':
      return <FlaskConical className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'heart-pulse':
      return <HeartPulse className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'bar-chart-3':
      return <BarChart3 className={iconClass} strokeWidth={2} aria-hidden="true" />;
  }
}

function BenefitIcon({ name }: { name: CMSBenefitIconName }) {
  const iconClass = 'h-5 w-5 text-[var(--color-primary)] shrink-0';
  switch (name) {
    case 'folder-check':
      return <FolderCheck className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'clock-arrow-down':
      return <ClockArrowDown className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'history':
      return <History className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'sliders-horizontal':
      return <SlidersHorizontal className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={iconClass} strokeWidth={2} aria-hidden="true" />;
  }
}

function FacilityIcon({ name }: { name: CMSFacilityIconName }) {
  const iconClass = 'h-5 w-5 text-[var(--color-primary)] shrink-0';
  switch (name) {
    case 'user-round':
      return <UserRound className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'building-2':
      return <Building2 className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'heart-handshake':
      return <HeartHandshake className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'briefcase-medical':
      return <BriefcaseMedical className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'clinic':
      return <Hospital className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'microscope':
      return <Microscope className={iconClass} strokeWidth={2} aria-hidden="true" />;
  }
}

export default function ClinicalManagementSoftware() {
  return (
    <div
      className="bg-[var(--brand-bg-cream)] flex flex-col min-h-screen"
      id="cms-page-root"
    >
      <SEO
        title={clinicalManagementSEO.title}
        description={clinicalManagementSEO.description}
        canonicalUrl={clinicalManagementSEO.canonicalUrl}
        schema={clinicalManagementSchema}
      />

      <Navbar />

      <main className="flex-grow">
        {/* SECTION 1: HERO (matching Hospital Management Software visual composition) */}
        <section
          className="w-full pt-[var(--space-lg)] pb-[var(--space-2xl)] sm:pt-[var(--space-2xl-3xl)] sm:pb-[var(--spacing-5xl)] md:pt-[var(--spacing-5xl)] md:pb-[var(--spacing-6xl)] px-[var(--space-md)] sm:px-[var(--space-lg)] lg:px-[var(--space-xl)] bg-[var(--brand-bg-cream)] border-b border-[var(--color-border)] overflow-hidden"
          id="cms-hero"
          aria-labelledby="cms-hero-heading"
        >
          <div className="max-w-[var(--container-max-width)] mx-auto">
            {/* Top Hero Content */}
            <div className="max-w-[var(--container-lg)] mx-auto text-center flex flex-col items-center mb-[var(--space-xl)] sm:mb-[var(--space-2xl-3xl)] md:mb-[var(--spacing-4xl)]">
              <Badge
                variant="dark"
                id="cms-hero-badge"
                className="mb-[var(--space-md)] sm:mb-[var(--space-lg)]"
              >
                {clinicalManagementHero.badge}
              </Badge>

              <Heading
                level={1}
                id="cms-hero-heading"
                className="text-[var(--color-brand-charcoal)] mb-[var(--space-md)] sm:mb-[var(--space-lg)] [text-wrap:balance]"
              >
                {clinicalManagementHero.headingPrefix}{' '}
                <span className="italic text-[var(--color-brand-charcoal)] block mt-[var(--space-xs)]">
                  {clinicalManagementHero.headingAccent}
                </span>
              </Heading>

              <p
                className="brand-text-4xl text-[var(--color-primary-hover)] mb-[var(--space-md)] sm:mb-[var(--space-lg)]"
                id="cms-hero-tagline"
              >
                {clinicalManagementHero.tagline}
              </p>

              <div
                className="space-y-[var(--space-md)] mb-[var(--space-xl)] sm:mb-[var(--space-2xl)]"
                id="cms-hero-copy"
              >
                {clinicalManagementHero.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? 'brand-text-2xl text-[var(--color-brand-gray-700)]'
                        : 'brand-text-2xl text-[var(--color-brand-gray-600)]'
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Hero Actions */}
              <div
                className="flex flex-wrap items-center justify-center gap-[var(--space-sm-md)] sm:gap-[var(--space-md)]"
                id="cms-hero-actions"
              >
                <Button
                  variant="primary"
                  href={clinicalManagementHero.ctas.demoHref}
                  id="cms-hero-btn-demo"
                  className="gap-[var(--space-sm)] whitespace-nowrap shrink-0"
                >
                  {clinicalManagementHero.ctas.demoLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button
                  variant="secondary"
                  href={clinicalManagementHero.ctas.chatHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="cms-hero-btn-chat"
                  className="gap-[var(--space-sm)] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {clinicalManagementHero.ctas.chatLabel}
                </Button>

                <Button
                  variant="outline"
                  href={clinicalManagementHero.ctas.contactHref}
                  id="cms-hero-btn-contact"
                  className="hover:border-[var(--color-brand-charcoal)] hover:bg-[var(--color-brand-white)] whitespace-nowrap shrink-0"
                >
                  {clinicalManagementHero.ctas.contactLabel}
                </Button>
              </div>
            </div>

            {/* Bottom Hero Visual (Clean, wide landscape frame without overlay) */}
            <div
              className="relative max-w-6xl mx-auto overflow-hidden shadow-[var(--shadow-xl)] bg-[var(--color-brand-white)]"
              id="cms-hero-image-block"
            >
              <div className="aspect-[4/3] md:aspect-[16/10] w-full relative">
                <img
                  src={cmsHero4x3_1024}
                  srcSet={`${cmsHero4x3_480} 480w, ${cmsHero4x3_768} 768w, ${cmsHero4x3_1024} 1024w`}
                  sizes="(max-width: 1280px) 92vw, 1152px"
                  alt="Physician and clinical nurse reviewing digital clinical information together in a sunlit modern outpatient consultation room"
                  width={1024}
                  height={768}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: INTEGRATED CLINICAL PLATFORM CAPABILITIES */}
        <section
          className="w-full py-12 sm:py-16 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand-white)] border-b border-[var(--color-border)]"
          id="cms-capabilities"
          aria-labelledby="cms-capabilities-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-14 md:mb-16 pb-8 border-b border-[var(--color-border)]">
              <div className="lg:col-span-7">
                <Badge
                  variant="dark"
                  id="cms-capabilities-badge"
                  className="mb-4 sm:mb-5"
                >
                  {clinicalCapabilitiesSection.badge}
                </Badge>
                <Heading
                  level={2}
                  id="cms-capabilities-heading"
                  className="text-[var(--color-brand-charcoal)] [text-wrap:balance]"
                >
                  {clinicalCapabilitiesSection.heading}
                </Heading>
              </div>
              <div className="lg:col-span-5">
                <p
                  className="brand-text-2xl text-[var(--color-brand-gray-600)]"
                  id="cms-capabilities-subtitle"
                >
                  {clinicalCapabilitiesSection.subtitle}
                </p>
              </div>
            </div>

            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--color-border)]"
              id="cms-capabilities-grid"
            >
              {clinicalCapabilitiesSection.items.map((item) => (
                <article
                  key={item.id}
                  id={`cms-capability-card-${item.id}`}
                  className="border-r border-b border-[var(--color-border)] bg-[var(--color-brand-white)] p-6 sm:p-[var(--space-xl)] flex flex-col justify-between transition-colors duration-200 hover:bg-[var(--brand-bg-cream)]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-sm font-medium tabular-nums text-[var(--color-primary-hover)]">
                        {item.number}
                      </span>
                      <div className="w-10 h-10 rounded-[var(--radius-lg)] bg-[var(--color-brand-blue-100)] flex items-center justify-center shrink-0">
                        <CapabilityIcon name={item.iconName} />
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

        {/* SECTION 3: BENEFITS OF OUR CLINICAL MANAGEMENT SOFTWARE */}
        <section
          className="w-full py-12 sm:py-16 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--brand-bg-cream)] border-b border-[var(--color-border)]"
          id="cms-benefits"
          aria-labelledby="cms-benefits-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: Heading, Intro & Real Clinical Coordination Image */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="mb-4 sm:mb-5">
                  <Badge variant="dark" id="cms-benefits-badge">
                    {clinicalBenefitsSection.badge}
                  </Badge>
                </div>
                <Heading
                  level={2}
                  id="cms-benefits-heading"
                  className="text-[var(--color-brand-charcoal)] mb-4 sm:mb-5 [text-wrap:balance]"
                >
                  {clinicalBenefitsSection.heading}
                </Heading>
                <p
                  className="brand-text-2xl text-[var(--color-brand-gray-600)] mb-6 sm:mb-8"
                  id="cms-benefits-subtitle"
                >
                  {clinicalBenefitsSection.subtitle}
                </p>

                <div className="w-full rounded-[var(--radius-2xl)] overflow-hidden border border-[var(--color-border-subtle)] bg-[var(--color-brand-white)] shadow-[var(--shadow-sm)]">
                  <div className="aspect-[4/3] w-full relative">
                    <img
                      src={cmsBenefits4x3_900}
                      srcSet={`${cmsBenefits4x3_480} 480w, ${cmsBenefits4x3_768} 768w, ${cmsBenefits4x3_900} 900w`}
                      sizes="(max-width: 1023px) 92vw, 480px"
                      alt="Clinic care coordinator and physician organizing patient visits and digital records at a modern clinic reception desk"
                      width={900}
                      height={675}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: 6 Clinical Benefits */}
              <div
                className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-[var(--space-lg)]"
                id="cms-benefits-grid"
              >
                {clinicalBenefitsSection.items.map((benefit) => (
                  <div
                    key={benefit.id}
                    id={`cms-benefit-card-${benefit.id}`}
                    className="bg-[var(--color-brand-white)] border border-[var(--color-border-subtle)] rounded-[var(--radius-2xl)] p-6 sm:p-[var(--space-xl)] flex flex-col justify-start"
                  >
                    <div className="w-10 h-10 rounded-[var(--radius-lg)] bg-[var(--color-brand-blue-100)] flex items-center justify-center mb-4 shrink-0">
                      <BenefitIcon name={benefit.iconName} />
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

        {/* SECTION 4: WHO CAN BENEFIT FROM OUR CLINICAL MANAGEMENT SOFTWARE? */}
        <section
          className="w-full py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand-white)] border-b border-[var(--color-border)]"
          id="cms-facilities"
          aria-labelledby="cms-facilities-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col">
                <div className="mb-4 sm:mb-5">
                  <Badge variant="dark" id="cms-facilities-badge">
                    {clinicalFacilitiesSection.badge}
                  </Badge>
                </div>
                <Heading
                  level={2}
                  id="cms-facilities-heading"
                  className="text-[var(--color-brand-charcoal)] mb-4 [text-wrap:balance]"
                >
                  {clinicalFacilitiesSection.heading}
                </Heading>
                <p className="brand-text-3xl text-[var(--color-brand-gray-600)] mb-6 sm:mb-8">
                  {clinicalFacilitiesSection.subtitle}
                </p>

                <div className="w-full rounded-[var(--radius-2xl)] overflow-hidden border border-[var(--color-border)] bg-[var(--brand-bg-cream)] shadow-[var(--shadow-sm)]">
                  <div className="aspect-[16/9] w-full relative">
                    <img
                      src={cmsConsultation16x9_1024}
                      srcSet={`${cmsConsultation16x9_480} 480w, ${cmsConsultation16x9_768} 768w, ${cmsConsultation16x9_1024} 1024w`}
                      sizes="(max-width: 1023px) 92vw, 592px"
                      alt="Doctor conducting an attentive outpatient clinical consultation with a patient in a bright modern clinic room"
                      width={1024}
                      height={576}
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
                id="cms-facilities-grid"
              >
                {clinicalFacilitiesSection.items.map((facility, idx) => (
                  <div
                    key={facility.id}
                    id={`cms-facility-item-${facility.id}`}
                    className={`flex items-center gap-3.5 bg-[var(--brand-bg-cream)] border border-[var(--color-border)] rounded-[var(--radius-xl)] px-5 py-4 ${
                      idx === clinicalFacilitiesSection.items.length - 1
                        ? 'sm:col-span-2'
                        : ''
                    }`}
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
          </div>
        </section>

        {/* SECTION 5: FREQUENTLY ASKED QUESTIONS */}
        <FAQ
          id="cms-faq-section"
          className="w-full py-12 sm:py-16 md:py-28 bg-[var(--brand-bg-cream)] border-b border-[var(--color-border)] overflow-hidden"
          headerId="cms-faq-header"
          badge="FAQ"
          badgeId="cms-faq-badge"
          headingId="cms-faq-heading"
          title="Frequently Asked Questions"
          accordionId="cms-faq-accordion"
          items={clinicalManagementFAQs}
          alwaysRenderAnswers
          questionAs="h3"
        />

        {/* SECTION 6: BOTTOM CONVERSION CTA & RELATED SOLUTIONS */}
        <section
          className="w-full py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--brand-bg-cream)]"
          id="cms-bottom-cta"
          aria-labelledby="cms-cta-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div
              className="relative bg-[var(--color-brand-blue-900)] text-[var(--color-brand-white)] py-10 px-5 sm:py-14 sm:px-8 md:py-20 md:px-12 rounded-[var(--radius-2xl)] overflow-hidden shadow-[var(--shadow-xl)] border border-white/10"
              id="cms-cta-banner"
            >
              <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-sky-500/10 rounded-full filter blur-[100px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[320px] h-[320px] bg-[var(--color-accent)]/15 rounded-full filter blur-[100px] pointer-events-none" />

              <div className="relative z-10 text-center max-w-3xl mx-auto flex flex-col items-center">
                <Heading
                  level={2}
                  id="cms-cta-heading"
                  className="text-[var(--color-brand-white)] mb-4 sm:mb-6 [text-wrap:balance]"
                >
                  {clinicalBottomCTA.heading}
                </Heading>

                <div className="space-y-3 mb-8 sm:mb-10" id="cms-cta-copy">
                  {clinicalBottomCTA.paragraphs.map((paragraph, index) => (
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
                  id="cms-cta-actions"
                >
                  <Button
                    variant="primary"
                    href={clinicalManagementHero.ctas.demoHref}
                    id="cms-cta-btn-demo"
                    className="gap-2 whitespace-nowrap shrink-0"
                  >
                    {clinicalManagementHero.ctas.demoLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>

                  <Button
                    variant="secondary"
                    href={clinicalManagementHero.ctas.chatHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="cms-cta-btn-chat"
                    className="gap-2 bg-[var(--color-brand-white)] text-[var(--color-brand-charcoal)] hover:bg-[var(--color-brand-gray-100)] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {clinicalManagementHero.ctas.chatLabel}
                  </Button>

                  <Button
                    variant="outline"
                    href={clinicalManagementHero.ctas.contactHref}
                    id="cms-cta-btn-contact"
                    className="text-[var(--color-brand-white)] border-white/40 hover:border-white hover:bg-white/10 whitespace-nowrap shrink-0"
                  >
                    {clinicalManagementHero.ctas.contactLabel}
                  </Button>
                </div>

                {/* Related Platform Cross-Links */}
                <nav
                  aria-label="Related healthcare software solutions"
                  id="cms-related-links"
                  className="w-full mt-10 pt-8 border-t border-white/15 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
                >
                  {clinicalBottomCTA.relatedLinks.map((link) => (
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
      </main>

      <Footer />
    </div>
  );
}
