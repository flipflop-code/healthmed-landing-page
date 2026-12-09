/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  UserPlus,
  QrCode,
  FlaskConical,
  FileText,
  FileCheck,
  Receipt,
  Package,
  ShieldCheck,
  Hospital,
  BarChart3,
} from 'lucide-react';
import ProductModulesGrid from '../../components/common/ProductModulesGrid';
import {
  labSolutionsSection,
  LabSolutionIconName,
} from '../../data/labManagementSoftware';

function SolutionIcon({ name }: { name: LabSolutionIconName }) {
  const iconClass = 'h-5 w-5 text-[var(--color-primary)] shrink-0';
  switch (name) {
    case 'user-plus':
      return <UserPlus className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'qr-code':
      return <QrCode className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'flask-conical':
      return <FlaskConical className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'file-text':
      return <FileText className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'file-check':
      return <FileCheck className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'receipt':
      return <Receipt className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'package':
      return <Package className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'hospital':
      return <Hospital className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'bar-chart-3':
      return <BarChart3 className={iconClass} strokeWidth={2} aria-hidden="true" />;
  }
}

export default function Solutions() {
  return (
    <ProductModulesGrid
      sectionId="lab-solutions"
      badgeId="lab-solutions-badge"
      headingId="lab-solutions-heading"
      subtitleId="lab-solutions-subtitle"
      gridId="lab-solutions-grid"
      cardIdPrefix="lab-solution-card"
      badge={labSolutionsSection.badge}
      heading={labSolutionsSection.heading}
      subtitle={labSolutionsSection.subtitle}
      items={labSolutionsSection.items.map((item) => ({
        id: item.id,
        number: item.number,
        title: item.title,
        description: item.description,
        icon: <SolutionIcon name={item.iconName} />,
      }))}
    />
  );
}
