/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BadgeCheck, Shield, Globe, CloudUpload } from 'lucide-react';
import { Heading } from '../../components/ui/Heading';
import { Button } from '../../components/ui/Button';

export default function ModernizeCTA() {
  const platformHighlights = [
    { label: 'CLOUD-BASED PLATFORM', icon: <CloudUpload className="h-6 w-6 text-slate-300" strokeWidth={1.6} /> },
    { label: 'MULTI-LOCATION READY', icon: <Globe className="h-6 w-6 text-slate-300" strokeWidth={1.6} /> },
    { label: 'ROLE-BASED ACCESS', icon: <Shield className="h-6 w-6 text-slate-300" strokeWidth={1.6} /> },
    { label: 'CONNECTED WORKFLOWS', icon: <BadgeCheck className="h-6 w-6 text-slate-300" strokeWidth={1.6} /> },
  ];

  return (
    <section className="bg-brand-bg py-12 md:py-24 border-b border-brand-gray-100 overflow-hidden" id="book-a-call">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dark nested banner card framed inside the warm cream background */}
        <div
          className="relative bg-brand-blue-900 text-white py-10 px-5 sm:py-14 sm:px-8 md:py-20 md:px-10 rounded-2xl md:rounded-none overflow-hidden shadow-2xl border border-white/5"
          id="modernize-cta-banner"
         >
          {/* Subtle glowing dark blue/cyan radial lights */}
          <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-sky-500/10 rounded-full filter blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-brand-blue-accent/10 rounded-full filter blur-[100px] pointer-events-none"></div>

          {/* Core Content */}
          <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
            
            <Heading level={2} id="modernize-cta-heading" className="text-white mb-4 sm:mb-6 max-w-3xl">
              Transform Your Healthcare <br className="hidden sm:inline" />
              <span className="italic block mt-1 sm:mt-2 text-white">
                Operations with HealthMed
              </span>
            </Heading>

            {/* Paragraph body subtitle */}
            <div className="space-y-2 mb-8 sm:mb-10 max-w-2xl">
              <p className="brand-text-3xl">
                Manage hospital operations, clinical workflows and diagnostic services more efficiently with integrated healthcare management software.
              </p>
              <p className="brand-text-2xl text-slate-200">
                Contact HealthMed to explore the right software solution for your organisation.
              </p>
            </div>

            {/* Navigation buttons */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10 sm:mb-16" id="cta-actions">
              <Button
                variant="primary"
                href="/contact?inquiry=demo"
                id="cta-btn-book"
              >
                Book a Free Software Demo
              </Button>
              <Button
                variant="outline"
                href="#solutions"
                id="cta-btn-learn" 
                className="text-white"
              >
                Explore Our Solutions
              </Button>
            </div>

          </div>

          {/* Platform highlights bottom line inside banner */}
          <div className="relative z-10 w-full pt-8 sm:pt-12 md:pt-16 border-t border-blue-700" id="cta-compliance-grid">
            <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 items-center justify-center">
              {platformHighlights.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center justify-center text-center" id={`cta-compliance-item-${idx}`}>
                  <div className="mb-3 text-brand-blue flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-gray-400 brand-text-xl uppercase select-none">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
