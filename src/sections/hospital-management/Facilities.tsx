/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Hospital,
  Building2,
  HeartPulse,
  Bed,
  Clock,
  Network,
} from 'lucide-react';
import ProductFacilitiesSection from '../../components/common/ProductFacilitiesSection';
import {
  hospitalFacilitiesSection,
  HMISFacilityIconName,
} from '../../data/hospitalManagementSoftware';
// @ts-expect-error - image asset type declaration may be missing
import hmsFacilities16x9_480 from '../../assets/images/hms_facilities_16x9_480.webp';
// @ts-expect-error - image asset type declaration may be missing
import hmsFacilities16x9_768 from '../../assets/images/hms_facilities_16x9_768.webp';
// @ts-expect-error - image asset type declaration may be missing
import hmsFacilities16x9_1024 from '../../assets/images/hms_facilities_16x9_1024.webp';

function FacilityIcon({ name }: { name: HMISFacilityIconName }) {
  const iconClass = 'h-5 w-5 text-[var(--color-primary)] shrink-0';
  switch (name) {
    case 'hospital':
      return <Hospital className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'building-2':
      return <Building2 className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'heart-pulse':
      return <HeartPulse className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'bed':
      return <Bed className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'network':
      return <Network className={iconClass} strokeWidth={2} aria-hidden="true" />;
  }
}

export default function Facilities() {
  return (
    <ProductFacilitiesSection
      idPrefix="hms"
      badge={hospitalFacilitiesSection.badge}
      heading={hospitalFacilitiesSection.heading}
      subtitle={hospitalFacilitiesSection.subtitle}
      image={{
        src: hmsFacilities16x9_1024,
        srcSet: `${hmsFacilities16x9_480} 480w, ${hmsFacilities16x9_768} 768w, ${hmsFacilities16x9_1024} 1024w`,
        sizes: '(max-width: 1023px) 92vw, 592px',
        alt: 'Bright sunlit multi-speciality hospital atrium and outpatient reception wing with physicians and care staff',
        width: 1024,
        height: 576,
      }}
      items={hospitalFacilitiesSection.items.map((facility) => ({
        id: facility.id,
        name: facility.name,
        icon: <FacilityIcon name={facility.iconName} />,
      }))}
    />
  );
}
