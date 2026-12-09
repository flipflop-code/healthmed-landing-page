/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import FAQComponent from '../../components/common/FAQ';
import { labManagementFAQs } from '../../data/labManagementSoftware';

export default function FAQ() {
  return (
    <FAQComponent
      id="lab-faq-section"
      className="w-full py-12 sm:py-16 md:py-28 bg-[var(--brand-bg-cream)] border-b border-[var(--color-border)] overflow-hidden"
      headerId="lab-faq-header"
      badge="FAQ"
      badgeId="lab-faq-badge"
      headingId="lab-faq-heading"
      title="Frequently Asked Questions"
      accordionId="lab-faq-accordion"
      items={labManagementFAQs}
      alwaysRenderAnswers
      questionAs="h3"
    />
  );
}
