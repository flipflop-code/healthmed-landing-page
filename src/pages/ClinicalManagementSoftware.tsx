/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SEO from '../components/ui/SEO';
import {
  clinicalManagementSEO,
  clinicalManagementSchema,
} from '../data/clinicalManagementSoftware';
import Hero from '../sections/clinical-management/Hero';
import Capabilities from '../sections/clinical-management/Capabilities';
import Benefits from '../sections/clinical-management/Benefits';
import Facilities from '../sections/clinical-management/Facilities';
import FAQ from '../sections/clinical-management/FAQ';
import CTA from '../sections/clinical-management/CTA';

export default function ClinicalManagementSoftware() {
  return (
    <div
      className="bg-[var(--brand-bg-cream)] flex flex-col min-h-screen"
      id="cms-page-root"
    >
      <SEO
        title={clinicalManagementSEO.title}
        description={clinicalManagementSEO.description}
        canonicalUrl={clinicalManagementSEO.canonicalUrl}
        schema={clinicalManagementSchema}
      />

      <Navbar />

      <main className="flex-grow">
        <Hero />
        <Capabilities />
        <Benefits />
        <Facilities />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
