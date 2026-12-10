/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  FolderCheck,
  ClockArrowDown,
  Workflow,
  History,
  SlidersHorizontal,
  ShieldCheck,
} from 'lucide-react';
import ProductBenefitsSection from '../../components/common/ProductBenefitsSection';
import {
  clinicalBenefitsSection,
  CMSBenefitIconName,
} from '../../data/clinicalManagementSoftware';
// @ts-expect-error - image asset type declaration may be missing
import cmsBenefits4x3_480 from '../../assets/images/cms_benefits_4x3_480.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsBenefits4x3_768 from '../../assets/images/cms_benefits_4x3_768.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsBenefits4x3_900 from '../../assets/images/cms_benefits_4x3_900.webp';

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

export default function Benefits() {
  return (
    <ProductBenefitsSection
      idPrefix="cms"
      badge={clinicalBenefitsSection.badge}
      heading={clinicalBenefitsSection.heading}
      subtitle={clinicalBenefitsSection.subtitle}
      image={{
        src: cmsBenefits4x3_900,
        srcSet: `${cmsBenefits4x3_480} 480w, ${cmsBenefits4x3_768} 768w, ${cmsBenefits4x3_900} 900w`,
        sizes: '(max-width: 1023px) 92vw, 480px',
        alt: 'Clinic care coordinator and physician organizing patient visits and digital records at a modern clinic reception desk',
        width: 900,
        height: 675,
      }}
      items={clinicalBenefitsSection.items.map((benefit) => ({
        id: benefit.id,
        title: benefit.title,
        description: benefit.description,
        icon: <BenefitIcon name={benefit.iconName} />,
      }))}
    />
  );
}
