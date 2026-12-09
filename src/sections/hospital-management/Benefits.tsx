/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Layers,
  Zap,
  HeartHandshake,
  Eye,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import ProductBenefitsSection from '../../components/common/ProductBenefitsSection';
import {
  hospitalBenefitsSection,
  HMISBenefitIconName,
} from '../../data/hospitalManagementSoftware';
// @ts-expect-error - image asset type declaration may be missing
import hmsBenefits4x3_480 from '../../assets/images/hms_benefits_4x3_480.webp';
// @ts-expect-error - image asset type declaration may be missing
import hmsBenefits4x3_768 from '../../assets/images/hms_benefits_4x3_768.webp';
// @ts-expect-error - image asset type declaration may be missing
import hmsBenefits4x3_900 from '../../assets/images/hms_benefits_4x3_900.webp';

function BenefitIcon({ name }: { name: HMISBenefitIconName }) {
  const iconClass = 'h-5 w-5 text-[var(--color-primary)] shrink-0';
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

export default function Benefits() {
  return (
    <ProductBenefitsSection
      idPrefix="hms"
      badge={hospitalBenefitsSection.badge}
      heading={hospitalBenefitsSection.heading}
      subtitle={hospitalBenefitsSection.subtitle}
      image={{
        src: hmsBenefits4x3_900,
        srcSet: `${hmsBenefits4x3_480} 480w, ${hmsBenefits4x3_768} 768w, ${hmsBenefits4x3_900} 900w`,
        sizes: '(max-width: 1023px) 92vw, 480px',
        alt: 'Hospital operations coordinators, physician, and nursing team reviewing patient admission workflows together at a modern hospital station',
        width: 900,
        height: 675,
      }}
      items={hospitalBenefitsSection.items.map((benefit) => ({
        id: benefit.id,
        title: benefit.title,
        description: benefit.description,
        icon: <BenefitIcon name={benefit.iconName} />,
      }))}
    />
  );
}
