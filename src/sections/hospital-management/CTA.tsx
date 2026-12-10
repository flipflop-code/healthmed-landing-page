/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import ProductCTASection from '../../components/common/ProductCTASection';
import {
  hospitalBottomCTA,
  hospitalManagementHero,
} from '../../data/hospitalManagementSoftware';

export default function CTA() {
  return (
    <ProductCTASection
      idPrefix="hms"
      heading={hospitalBottomCTA.heading}
      paragraphs={hospitalBottomCTA.paragraphs}
      ctas={hospitalManagementHero.ctas}
      relatedLinks={hospitalBottomCTA.relatedLinks}
    />
  );
}
