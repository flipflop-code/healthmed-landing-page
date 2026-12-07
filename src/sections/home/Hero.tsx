/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heading } from '../../components/ui/Heading';
import { Button } from '../../components/ui/Button';
// @ts-expect-error - image asset type declaration may be missing
import hero4x3_480 from '../../assets/images/hero_image-4x3-480.webp';
// @ts-expect-error - image asset type declaration may be missing
import hero4x3_600 from '../../assets/images/hero_image-4x3-600.webp';
// @ts-expect-error - image asset type declaration may be missing
import hero4x3_768 from '../../assets/images/hero_image-4x3-768.webp';
// @ts-expect-error - image asset type declaration may be missing
import hero16x10_960 from '../../assets/images/hero_image-16x10-960.webp';
// @ts-expect-error - image asset type declaration may be missing
import hero16x10_1200 from '../../assets/images/hero_image-16x10-1200.webp';

export default function Hero() {
  return (
    <section className="bg-brand-bg pt-6 pb-12 sm:pt-14 sm:pb-20 md:pt-20 md:pb-28 overflow-hidden" id="home">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Accent Label */}
        <div className="flex justify-center mb-3 sm:mb-6">
          <div
            className="brand-text-3xl text-brand-blue-600 text-center"
            id="hero-badge"
          >
            Integrated Healthcare Software
          </div>
        </div>

        {/* Dynamic Display Headline */}
        <div className="text-center max-w-4xl mx-auto mb-5 sm:mb-6 md:mb-8">
          <div>
            <Heading
              level={1}
              id="hero-heading"
              className="hero-title text-center"
            >
              Hospital Management Software for <br className="hidden sm:inline" />
              <span className="italic block mt-1 sm:mt-2 text-brand-charcoal">
                Smarter Healthcare Operations
              </span>
            </Heading>
          </div>

          {/* Subheading description */}
          <div
            className="mt-3 sm:mt-6 text-brand-gray-700 brand-text-3xl max-w-[1000px] mx-auto space-y-2 sm:space-y-3"
            id="hero-description"
          >
            <p>
              HealthMed provides integrated hospital management software designed to simplify healthcare operations and improve patient care.
            </p>
            <p className="brand-text-2xl text-brand-gray-600">
              Alongside our core hospital platform, our Clinic Management Software and Laboratory Management Software help hospitals, clinics and diagnostic laboratories manage patient records, appointments, clinical workflows, billing, pharmacy operations and laboratory processes through a connected digital platform.
            </p>
          </div>
        </div>

        {/* Call to Actions CTA Buttons */}
        <div
          className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-6 sm:mb-14 md:mb-20"
          id="hero-actions"
        >
          <Button
            href="/contact?inquiry=demo"
            variant="secondary"
            id="hero-btn-book"
          >
            Book a Free Demo
          </Button>
          <Button
            href="#solutions"
            variant="outline"
            id="hero-btn-learn"
          >
            Explore Our Solutions
          </Button>
        </div>

        {/* Hero Visual Container */}
        <div
          className="relative max-w-6xl mx-auto overflow-hidden shadow-xl bg-white group"
          id="hero-image-block"
        >
          <div className="aspect-[4/3] md:aspect-[16/10] w-full relative">
            <picture className="block w-full h-full">
              <source
                media="(max-width: 767px)"
                srcSet={`${hero4x3_480} 480w, ${hero4x3_600} 600w, ${hero4x3_768} 768w`}
                sizes="92vw"
                type="image/webp"
              />
              <img
                src={hero16x10_1200}
                srcSet={`${hero16x10_960} 960w, ${hero16x10_1200} 1200w`}
                sizes="(max-width: 1280px) 92vw, 1152px"
                alt="Healthcare management software for hospitals and clinics"
                width={1200}
                height={750}
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>

      </div>
    </section>
  );
}
