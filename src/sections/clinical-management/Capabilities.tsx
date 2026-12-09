/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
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
} from 'lucide-react';
import ProductModulesGrid from '../../components/common/ProductModulesGrid';
import {
  clinicalCapabilitiesSection,
  CMSCapabilityIconName,
} from '../../data/clinicalManagementSoftware';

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

export default function Capabilities() {
  return (
    <ProductModulesGrid
      sectionId="cms-capabilities"
      badgeId="cms-capabilities-badge"
      headingId="cms-capabilities-heading"
      subtitleId="cms-capabilities-subtitle"
      gridId="cms-capabilities-grid"
      cardIdPrefix="cms-capability-card"
      badge={clinicalCapabilitiesSection.badge}
      heading={clinicalCapabilitiesSection.heading}
      subtitle={clinicalCapabilitiesSection.subtitle}
      items={clinicalCapabilitiesSection.items.map((item) => ({
        id: item.id,
        number: item.number,
        title: item.title,
        description: item.description,
        icon: <CapabilityIcon name={item.iconName} />,
      }))}
    />
  );
}
