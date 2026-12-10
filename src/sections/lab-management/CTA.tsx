/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import ProductCTASection from '../../components/common/ProductCTASection';
import {
  labBottomCTA,
  labManagementHero,
} from '../../data/labManagementSoftware';

export default function CTA() {
  return (
    <ProductCTASection
      idPrefix="lab"
      heading={labBottomCTA.heading}
      paragraphs={labBottomCTA.paragraphs}
      ctas={labManagementHero.ctas}
      relatedLinks={labBottomCTA.relatedLinks}
    />
  );
}
