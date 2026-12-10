/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SEO from '../components/ui/SEO';
import {
  labManagementSEO,
  labManagementSchema,
} from '../data/labManagementSoftware';
import Hero from '../sections/lab-management/Hero';
import Solutions from '../sections/lab-management/Solutions';
import Benefits from '../sections/lab-management/Benefits';
import Facilities from '../sections/lab-management/Facilities';
import FAQ from '../sections/lab-management/FAQ';
import CTA from '../sections/lab-management/CTA';

export default function LabManagementSoftware() {
  return (
    <div
      className="bg-[var(--brand-bg-cream)] flex flex-col min-h-screen"
      id="lab-page-root"
    >
      <SEO
        title={labManagementSEO.title}
        description={labManagementSEO.description}
        canonicalUrl={labManagementSEO.canonicalUrl}
        schema={labManagementSchema}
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
