/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
// @ts-expect-error - image asset type declaration may be missing
import logoImg from '../../assets/images/logo.webp';
import { ProtectedEmailLink } from '../common/ProtectedEmail';

export default function Footer() {
  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/#about' },
    { label: 'Insights', href: '/insights' },
    { label: 'Contact Us', href: '/contact' },
  ];

  const modulesLinks = [
    { label: 'Clinical Operations', href: '/clinical-management-software' },
    { label: 'Diagnostics', href: '/lab-management-software' },
    { label: 'Pharmacy & Inventory', href: '/#features' },
    { label: 'Revenue & Finance', href: '/#features' },
    { label: 'Hospital Operations', href: '/hospital-management-software' },
    { label: 'Workforce Management', href: '/#products' },
    { label: 'Analytics & Quality', href: '/#features' },
    { label: 'Platform Administration', href: '/#products' },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-[var(--color-brand-charcoal)] border-t border-[var(--color-border-glass-light)]"
      id="app-footer"
    >
      <div className="w-full max-w-[var(--container-max-width)] mx-auto px-[var(--space-md)] sm:px-[var(--space-lg)] md:px-[var(--space-xl)] py-[var(--space-2xl)] md:py-[var(--space-3xl)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2.3fr_1fr_1.6fr_1.3fr] gap-[var(--space-xl)] sm:gap-[var(--space-2xl)] lg:gap-[var(--space-3xl)]">

          {/* Column 1: Brand Info */}
          <div className="flex flex-col">
            <div className="inline-block select-none pointer-events-none mb-[var(--space-md-lg)] sm:mb-[var(--space-xl)]" id="footer-logo-container">
              <img
                src={logoImg}
                alt="Healthmed Logo"
                width={190}
                height={37}
                className="h-[var(--space-xl-2xl)] sm:h-[var(--space-2xl)] w-auto object-contain"
                decoding="async"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="brand-text-xl text-[var(--color-brand-gray-300)] mb-[var(--space-lg)] sm:mb-[var(--space-xl-2xl)] max-w-[21rem]" id="footer-brand-info">
              Healthmed truly understands the problems of healthcare people and has built usable solutions to help them solve their everyday problems.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col">
            <h3 className="brand-text-3xl-medium text-[var(--color-brand-white)] mb-[var(--space-md)] sm:mb-[var(--space-lg-xl)]" id="footer-quicklinks-heading">
              Quick Links
            </h3>
            <ul className="list-none p-0 m-0 flex flex-col gap-[var(--space-sm-md)] sm:gap-[var(--space-md)]">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="brand-text-xl text-[var(--color-brand-gray-300)] no-underline transition-colors duration-[var(--transition-duration-default)] inline-block hover:text-[var(--color-brand-white)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-white)] rounded-[var(--radius-sm)]"
                    id={`footer-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/sitemap.xml"
                  aria-label="XML Sitemap for HealthMed Technologies website"
                  className="brand-text-xl text-[var(--color-brand-gray-300)] no-underline transition-colors duration-[var(--transition-duration-default)] inline-block hover:text-[var(--color-brand-white)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-white)] rounded-[var(--radius-sm)]"
                  id="footer-link-xml-sitemap"
                >
                  Sitemap
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Modules */}
          <div className="flex flex-col">
            <h3 className="brand-text-3xl-medium text-[var(--color-brand-white)] mb-[var(--space-md)] sm:mb-[var(--space-lg-xl)]" id="footer-modules-heading">
              Our Modules
            </h3>
            <ul className="list-none p-0 m-0 flex flex-col gap-[var(--space-sm-md)] sm:gap-[var(--space-md)]">
              {modulesLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="brand-text-xl text-[var(--color-brand-gray-300)] no-underline transition-colors duration-[var(--transition-duration-default)] inline-block hover:text-[var(--color-brand-white)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-white)] rounded-[var(--radius-sm)]"
                    id={`footer-module-link-${link.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get In Touch */}
          <div className="flex flex-col">
            <h3 className="brand-text-3xl-medium text-[var(--color-brand-white)] mb-[var(--space-md)] sm:mb-[var(--space-lg-xl)]" id="footer-getintouch-heading">
              Get in Touch
            </h3>
            <div className="flex flex-col gap-[var(--space-md)] sm:gap-[var(--space-lg-xl)]">
              <div className="flex flex-col gap-[var(--space-sm)]">
                <span className="brand-text-xl-medium text-[var(--color-brand-white)]">
                  Email
                </span>
                <ProtectedEmailLink
                  className="brand-text-xl md:text-nowrap text-[var(--color-brand-gray-300)] no-underline transition-colors duration-[var(--transition-duration-default)] break-words inline-block hover:text-[var(--color-brand-white)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-white)] rounded-[var(--radius-sm)]"
                  id="footer-link-email"
                />
              </div>

              <div className="flex flex-col gap-[var(--space-sm)]">
                <span className="brand-text-xl-medium text-[var(--color-brand-white)]">
                  Phone
                </span>
                <a
                  href="https://wa.me/917550002160"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brand-text-xl text-[var(--color-brand-gray-300)] no-underline transition-colors duration-[var(--transition-duration-default)] break-words inline-block hover:text-[var(--color-brand-white)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-white)] rounded-[var(--radius-sm)]"
                  id="footer-link-phone"
                >
                  +91 7550002160
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Full width divider line */}
      <hr className="w-full border-0 border-t border-[var(--color-border-glass-light)] mt-[var(--space-xl)] sm:mt-[var(--space-2xl)] md:mt-[var(--space-3xl)]" />

      {/* Legal bar */}
      <div className="w-full max-w-[var(--container-max-width)] mx-auto px-[var(--space-md)] sm:px-[var(--space-lg)] md:px-[var(--space-xl)] py-[var(--space-lg)] text-center flex justify-center items-center">
        <p className="brand-text-xl text-[var(--color-brand-gray-300)]" id="footer-copyright">
          © {currentYear} Healthmed Technologies India Pvt Ltd. All rights reserved
        </p>
      </div>
    </footer>
  );
}
