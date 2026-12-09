/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import ProductCTASection from '../../components/common/ProductCTASection';
import {
  clinicalBottomCTA,
  clinicalManagementHero,
} from '../../data/clinicalManagementSoftware';

export default function CTA() {
  return (
    <ProductCTASection
      idPrefix="cms"
      heading={clinicalBottomCTA.heading}
      paragraphs={clinicalBottomCTA.paragraphs}
      ctas={clinicalManagementHero.ctas}
      relatedLinks={clinicalBottomCTA.relatedLinks}
    />
  );
}
