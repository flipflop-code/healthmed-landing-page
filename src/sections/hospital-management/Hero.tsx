/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import ProductHeroSection from '../../components/common/ProductHeroSection';
import { hospitalManagementHero } from '../../data/hospitalManagementSoftware';
// @ts-expect-error - image asset type declaration may be missing
import hmsHero4x3_480 from '../../assets/images/hms_hero_4x3_480.webp';
// @ts-expect-error - image asset type declaration may be missing
import hmsHero4x3_768 from '../../assets/images/hms_hero_4x3_768.webp';
// @ts-expect-error - image asset type declaration may be missing
import hmsHero4x3_900 from '../../assets/images/hms_hero_4x3_900.webp';

export default function Hero() {
  return (
    <ProductHeroSection
      idPrefix="hms"
      badge={hospitalManagementHero.badge}
      headingPrefix={hospitalManagementHero.headingPrefix}
      headingAccent={hospitalManagementHero.headingAccent}
      tagline={hospitalManagementHero.tagline}
      paragraphs={hospitalManagementHero.paragraphs}
      overviewTitles={[
        'Centralised Hospital Platform',
        'Cloud-Based Departmental Visibility',
      ]}
      ctas={hospitalManagementHero.ctas}
      image={{
        src: hmsHero4x3_900,
        srcSet: `${hmsHero4x3_480} 480w, ${hmsHero4x3_768} 768w, ${hmsHero4x3_900} 900w`,
        sizes: '(max-width: 1023px) 92vw, 600px',
        alt: 'Doctor and hospital coordinator managing patient records and hospital operations using cloud-based hospital management software in a multi-speciality hospital',
        width: 900,
        height: 675,
      }}
    />
  );
}
