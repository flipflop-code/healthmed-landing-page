/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SEO from '../components/ui/SEO';
import {
  hospitalManagementSEO,
  hospitalManagementSchema,
} from '../data/hospitalManagementSoftware';
import Hero from '../sections/hospital-management/Hero';
import Solutions from '../sections/hospital-management/Solutions';
import Benefits from '../sections/hospital-management/Benefits';
import Facilities from '../sections/hospital-management/Facilities';
import FAQ from '../sections/hospital-management/FAQ';
import CTA from '../sections/hospital-management/CTA';

export default function HospitalManagementSoftware() {
  return (
    <div
      className="bg-[var(--brand-bg-cream)] flex flex-col min-h-screen"
      id="hms-page-root"
    >
      <SEO
        title={hospitalManagementSEO.title}
        description={hospitalManagementSEO.description}
        canonicalUrl={hospitalManagementSEO.canonicalUrl}
        schema={hospitalManagementSchema}
      />

      <Navbar />

      <main className="flex-grow">
        <Hero />
        <Solutions />
        <Benefits />
        <Facilities />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
