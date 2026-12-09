/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Microscope,
  FlaskConical,
  Stethoscope,
  Building2,
  Hospital,
  Network,
} from 'lucide-react';
import ProductFacilitiesSection from '../../components/common/ProductFacilitiesSection';
import {
  labFacilitiesSection,
  LabFacilityIconName,
} from '../../data/labManagementSoftware';
// @ts-expect-error - image asset type declaration may be missing
import labFacilities16x9_480 from '../../assets/images/lab_facilities_16x9_480.webp';
// @ts-expect-error - image asset type declaration may be missing
import labFacilities16x9_768 from '../../assets/images/lab_facilities_16x9_768.webp';
// @ts-expect-error - image asset type declaration may be missing
import labFacilities16x9_1024 from '../../assets/images/lab_facilities_16x9_1024.webp';

function FacilityIcon({ name }: { name: LabFacilityIconName }) {
  const iconClass = 'h-5 w-5 text-[var(--color-primary)] shrink-0';
  switch (name) {
    case 'microscope':
      return <Microscope className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'test-tubes':
      return <FlaskConical className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'building-2':
      return <Building2 className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'hospital':
      return <Hospital className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'network':
      return <Network className={iconClass} strokeWidth={2} aria-hidden="true" />;
  }
}

export default function Facilities() {
  return (
    <ProductFacilitiesSection
      idPrefix="lab"
      badge={labFacilitiesSection.badge}
      heading={labFacilitiesSection.heading}
      subtitle={labFacilitiesSection.subtitle}
      image={{
        src: labFacilities16x9_1024,
        srcSet: `${labFacilities16x9_480} 480w, ${labFacilities16x9_768} 768w, ${labFacilities16x9_1024} 1024w`,
        sizes: '(max-width: 1023px) 92vw, 592px',
        alt: 'Spacious modern diagnostic and pathology laboratory with technologists operating automated analyzers along bright benches',
        width: 1024,
        height: 576,
      }}
      items={labFacilitiesSection.items.map((facility) => ({
        id: facility.id,
        name: facility.name,
        icon: <FacilityIcon name={facility.iconName} />,
      }))}
    />
  );
}
