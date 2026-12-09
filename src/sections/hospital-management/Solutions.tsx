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
} from 'lucide-react';
import ProductModulesGrid from '../../components/common/ProductModulesGrid';
import {
  hospitalSolutionsSection,
  HMISSolutionItem,
} from '../../data/hospitalManagementSoftware';

function SolutionIcon({ name }: { name: HMISSolutionItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[var(--color-primary)] shrink-0';
  switch (name) {
    case 'user-plus':
      return <UserPlus className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'bed-double':
      return <BedDouble className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'receipt':
      return <Receipt className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'pill':
      return <Pill className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'flask':
      return <FlaskConical className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'package':
      return <Package className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'bar-chart':
      return <BarChart3 className={iconClass} strokeWidth={2} aria-hidden="true" />;
  }
}

export default function Solutions() {
  return (
    <ProductModulesGrid
      sectionId="hms-solutions"
      badgeId="hms-solutions-badge"
      headingId="hms-solutions-heading"
      subtitleId="hms-solutions-subtitle"
      gridId="hms-solutions-grid"
      cardIdPrefix="hms-solution-card"
      badge={hospitalSolutionsSection.badge}
      heading={hospitalSolutionsSection.heading}
      subtitle={hospitalSolutionsSection.subtitle}
      items={hospitalSolutionsSection.items.map((item) => ({
        id: item.id,
        number: item.number,
        title: item.title,
        description: item.description,
        icon: <SolutionIcon name={item.iconName} />,
      }))}
    />
  );
}
