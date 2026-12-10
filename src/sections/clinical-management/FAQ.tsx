/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import FAQComponent from '../../components/common/FAQ';
import { clinicalManagementFAQs } from '../../data/clinicalManagementSoftware';

export default function FAQ() {
  return (
    <FAQComponent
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
  );
}
