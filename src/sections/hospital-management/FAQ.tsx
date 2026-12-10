/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import FAQComponent from '../../components/common/FAQ';
import { hospitalManagementFAQs } from '../../data/hospitalManagementSoftware';

export default function FAQ() {
  return (
    <FAQComponent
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
      questionAs="h3"
    />
  );
}
