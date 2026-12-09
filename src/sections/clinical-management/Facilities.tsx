/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  UserRound,
  Building2,
  Stethoscope,
  HeartHandshake,
  BriefcaseMedical,
  Hospital,
  Microscope,
} from 'lucide-react';
import ProductFacilitiesSection from '../../components/common/ProductFacilitiesSection';
import {
  clinicalFacilitiesSection,
  CMSFacilityIconName,
} from '../../data/clinicalManagementSoftware';
// @ts-expect-error - image asset type declaration may be missing
import cmsConsultation16x9_480 from '../../assets/images/cms_consultation_16x9_480.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsConsultation16x9_768 from '../../assets/images/cms_consultation_16x9_768.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsConsultation16x9_1024 from '../../assets/images/cms_consultation_16x9_1024.webp';

function FacilityIcon({ name }: { name: CMSFacilityIconName }) {
  const iconClass = 'h-5 w-5 text-[var(--color-primary)] shrink-0';
  switch (name) {
    case 'user-round':
      return <UserRound className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'building-2':
      return <Building2 className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'heart-handshake':
      return <HeartHandshake className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'briefcase-medical':
      return <BriefcaseMedical className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'clinic':
      return <Hospital className={iconClass} strokeWidth={2} aria-hidden="true" />;
    case 'microscope':
      return <Microscope className={iconClass} strokeWidth={2} aria-hidden="true" />;
  }
}

export default function Facilities() {
  return (
    <ProductFacilitiesSection
      idPrefix="cms"
      badge={clinicalFacilitiesSection.badge}
      heading={clinicalFacilitiesSection.heading}
      subtitle={clinicalFacilitiesSection.subtitle}
      image={{
        src: cmsConsultation16x9_1024,
        srcSet: `${cmsConsultation16x9_480} 480w, ${cmsConsultation16x9_768} 768w, ${cmsConsultation16x9_1024} 1024w`,
        sizes: '(max-width: 1023px) 92vw, 592px',
        alt: 'Doctor conducting an attentive outpatient clinical consultation with a patient in a bright modern clinic room',
        width: 1024,
        height: 576,
      }}
      items={clinicalFacilitiesSection.items.map((facility) => ({
        id: facility.id,
        name: facility.name,
        icon: <FacilityIcon name={facility.iconName} />,
      }))}
    />
  );
}
