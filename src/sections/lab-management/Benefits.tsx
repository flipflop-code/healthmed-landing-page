/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Workflow,
  QrCode,
  Zap,
  Layers,
  Package,
  TrendingUp,
} from 'lucide-react';
import ProductBenefitsSection from '../../components/common/ProductBenefitsSection';
import {
  labBenefitsSection,
  LabBenefitIconName,
} from '../../data/labManagementSoftware';
// @ts-expect-error - image asset type declaration may be missing
import labBenefits4x3_480 from '../../assets/images/lab_benefits_4x3_480.webp';
// @ts-expect-error - image asset type declaration may be missing
import labBenefits4x3_768 from '../../assets/images/lab_benefits_4x3_768.webp';
// @ts-expect-error - image asset type declaration may be missing
import labBenefits4x3_900 from '../../assets/images/lab_benefits_4x3_900.webp';

function BenefitIcon({ name }: { name: LabBenefitIconName }) {
  const iconClass = 'h-5 w-5 text-[var(--color-primary)] shrink-0';
  switch (name) {
    case 'workflow':
      return <Workflow className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'qr-code':
      return <QrCode className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'zap':
      return <Zap className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'package':
      return <Package className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className={iconClass} strokeWidth={2} aria-hidden="true" />;
  }
}

export default function Benefits() {
  return (
    <ProductBenefitsSection
      idPrefix="lab"
      badge={labBenefitsSection.badge}
      heading={labBenefitsSection.heading}
      subtitle={labBenefitsSection.subtitle}
      image={{
        src: labBenefits4x3_900,
        srcSet: `${labBenefits4x3_480} 480w, ${labBenefits4x3_768} 768w, ${labBenefits4x3_900} 900w`,
        sizes: '(max-width: 1023px) 92vw, 480px',
        alt: 'Diagnostic laboratory coordinator scanning barcoded specimen tubes at a bright laboratory reception and accessioning bench',
        width: 900,
        height: 675,
      }}
      items={labBenefitsSection.items.map((benefit) => ({
        id: benefit.id,
        title: benefit.title,
        description: benefit.description,
        icon: <BenefitIcon name={benefit.iconName} />,
      }))}
    />
  );
}
