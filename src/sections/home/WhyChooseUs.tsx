/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BadgeCheck } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Heading } from '../../components/ui/Heading';
// @ts-expect-error - image asset type declaration may be missing
import doctor1x1_480 from '../../assets/images/why_choose_us_doctor-1x1-480.webp';
// @ts-expect-error - image asset type declaration may be missing
import doctor1x1_500 from '../../assets/images/why_choose_us_doctor-1x1-500.webp';
// @ts-expect-error - image asset type declaration may be missing
import doctor1x1_768 from '../../assets/images/why_choose_us_doctor-1x1-768.webp';
// @ts-expect-error - image asset type declaration may be missing
import doctor4x3_640 from '../../assets/images/why_choose_us_doctor-4x3-640.webp';
// @ts-expect-error - image asset type declaration may be missing
import doctor4x3_960 from '../../assets/images/why_choose_us_doctor-4x3-960.webp';

export default function WhyChooseUs() {
  const checkmarks = [
    'Integrated healthcare management',
    'Centralised patient information',
    'Streamlined administrative workflows',
    'Improved coordination between departments',
    'Multi-location management capabilities',
    'Better operational visibility',
    'Reduced manual documentation',
  ];

  return (
    <section className="bg-brand-bg py-12 sm:py-16 md:py-28 border-b border-brand-gray-100" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Text and bullet listings (takes 7 columns in desktop for beautiful spacing) */}
          <div
            className="lg:col-span-7 flex flex-col space-y-6 md:space-y-7"
            id="whychooseus-text-panel"
          >
            {/* Pill Badge */}
            <div className="flex">
              <Badge variant="dark" id="why-choose-us-badge">
                Why Choose HealthMed
              </Badge>
            </div>

             {/* Display Headings with custom serif italics */}
            <div className="space-y-3">
              <Heading level={2} id="why-choose-us-heading" className="text-brand-charcoal">
                Why Choose HealthMed <br className="hidden sm:inline" />
                <span className="italic block mt-1 sm:mt-2 text-brand-charcoal">
                  Healthcare Software?
                </span>
              </Heading>
            </div>

            {/* Paragraph body */}
            <p className="text-brand-gray-800 brand-text-3xl max-w-xl" id="whychooseus-descr">
              HealthMed is designed to help healthcare organisations manage their operations through connected digital workflows.
            </p>

            {/* List checklist items - 2 column grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 sm:gap-y-4 pt-2 sm:pt-4 md:pt-6" id="whychooseus-grid">
              {checkmarks.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 brand-text-xl text-brand-slate" id={`whychooseus-item-${idx}`}>
                  <BadgeCheck className="h-[21px] w-[21px] text-brand-blue flex-shrink-0" fill="currentColor" stroke="white" strokeWidth={2.5} />
                  <span className="brand-text-xl-medium text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Exact Photographic Illustration representing neon shield clinical doctor (takes 5 columns) */}
          <div
            className="lg:col-span-5 flex"
            id="whychooseus-graphic-panel"
          >
            <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] sm:min-h-[350px] md:min-h-[450px] lg:min-h-0 overflow-hidden shadow-xl border border-gray-200/50 bg-white group">
              <picture className="block w-full h-full">
                <source
                  media="(min-width: 768px) and (max-width: 1023px)"
                  srcSet={`${doctor4x3_640} 640w, ${doctor4x3_960} 960w`}
                  sizes="92vw"
                  type="image/webp"
                />
                <img
                  src={doctor1x1_500}
                  srcSet={`${doctor1x1_480} 480w, ${doctor1x1_500} 500w, ${doctor1x1_768} 768w`}
                  sizes="(max-width: 767px) 92vw, 475px"
                  alt="Doctor wearing medical uniform holding glowing neon shield"
                  width={475}
                  height={475}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              {/* Overlay with matching soft lighting */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-black/25 via-transparent to-white/5"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}