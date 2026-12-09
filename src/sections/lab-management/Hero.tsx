/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import ProductHeroSection from '../../components/common/ProductHeroSection';
import { labManagementHero } from '../../data/labManagementSoftware';
// @ts-expect-error - image asset type declaration may be missing
import labHero4x3_480 from '../../assets/images/lab_hero_4x3_480.webp';
// @ts-expect-error - image asset type declaration may be missing
import labHero4x3_768 from '../../assets/images/lab_hero_4x3_768.webp';
// @ts-expect-error - image asset type declaration may be missing
import labHero4x3_1024 from '../../assets/images/lab_hero_4x3_1024.webp';

export default function Hero() {
  return (
    <ProductHeroSection
      idPrefix="lab"
      badge={labManagementHero.badge}
      headingPrefix={labManagementHero.headingPrefix}
      headingAccent={labManagementHero.headingAccent}
      tagline={labManagementHero.tagline}
      paragraphs={labManagementHero.paragraphs}
      overviewTitles={[
        'Centralised Laboratory Platform',
        'End-to-End LIMS Workflows',
      ]}
      ctas={labManagementHero.ctas}
      image={{
        src: labHero4x3_1024,
        srcSet: `${labHero4x3_480} 480w, ${labHero4x3_768} 768w, ${labHero4x3_1024} 1024w`,
        sizes: '(max-width: 1023px) 92vw, 600px',
        alt: 'Clinical laboratory technician and pathologist reviewing specimen racks alongside an automated diagnostic analyzer in a bright laboratory',
        width: 1024,
        height: 768,
      }}
    />
  );
}
