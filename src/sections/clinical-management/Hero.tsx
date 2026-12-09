/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import ProductHeroSection from '../../components/common/ProductHeroSection';
import { clinicalManagementHero } from '../../data/clinicalManagementSoftware';
// @ts-expect-error - image asset type declaration may be missing
import cmsHero4x3_480 from '../../assets/images/cms_hero_4x3_480.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsHero4x3_768 from '../../assets/images/cms_hero_4x3_768.webp';
// @ts-expect-error - image asset type declaration may be missing
import cmsHero4x3_1024 from '../../assets/images/cms_hero_4x3_1024.webp';

export default function Hero() {
  return (
    <ProductHeroSection
      idPrefix="cms"
      badge={clinicalManagementHero.badge}
      headingPrefix={clinicalManagementHero.headingPrefix}
      headingAccent={clinicalManagementHero.headingAccent}
      tagline={clinicalManagementHero.tagline}
      paragraphs={clinicalManagementHero.paragraphs}
      overviewTitles={[
        'Centralised Clinic Workflows',
        'Paperless EMR for Clinics',
      ]}
      ctas={clinicalManagementHero.ctas}
      image={{
        src: cmsHero4x3_1024,
        srcSet: `${cmsHero4x3_480} 480w, ${cmsHero4x3_768} 768w, ${cmsHero4x3_1024} 1024w`,
        sizes: '(max-width: 1023px) 92vw, 600px',
        alt: 'Physician and clinical nurse reviewing digital clinical information together in a sunlit modern outpatient consultation room',
        width: 1024,
        height: 768,
      }}
    />
  );
}
