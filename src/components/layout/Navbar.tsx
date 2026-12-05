/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation, Link } from 'react-router-dom';
// @ts-expect-error - image asset type declaration may be missing
import logoImg from '../../assets/images/logo.webp';

export function Logo({ id = 'nav-logo' }: { id?: string }) {
  return (
    <div className="flex items-center justify-center py-1" id={id}>
      <img
        src={logoImg}
        alt="Healthmed Logo"
        width={190}
        height={37}
        className="h-8 sm:h-9 md:h-10 lg:h-11 w-auto object-contain max-h-11 select-none transition-all duration-300"
        decoding="async"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModulesOpen, setIsModulesOpen] = useState(false);
  const [isMobileAccordionOpen, setIsMobileAccordionOpen] = useState(false);

  const modulesWrapperRef = useRef<HTMLDivElement>(null);
  const modulesTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileScrollContainerRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const navigatedRef = useRef(false);

  const closeMobileMenu = useCallback((restoreFocus = false) => {
    setIsOpen(false);
    setIsMobileAccordionOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        mobileToggleRef.current?.focus({ preventScroll: true });
      });
    }
  }, []);

  const handleMobileLinkClick = useCallback(() => {
    navigatedRef.current = true;
    closeMobileMenu(false);
  }, [closeMobileMenu]);

  // Lock viewport scrolling in place and manage dialog Escape / focus trap when mobile menu is open
  useEffect(() => {
    if (!isOpen) return;

    navigatedRef.current = false;
    const savedScrollY = window.scrollY || window.pageYOffset || 0;
    const rootEl = document.documentElement;
    const prevHtmlOverflow = rootEl.style.overflow;
    const prevHtmlOverscroll = rootEl.style.overscrollBehavior;

    // Lock scroll on the root element (not body) so sticky header & scrollY remain intact
    rootEl.style.overflow = 'hidden';
    rootEl.style.overscrollBehavior = 'none';

    const focusTimer = requestAnimationFrame(() => {
      mobileCloseRef.current?.focus({ preventScroll: true });
    });

    const handleTouchMove = (event: TouchEvent) => {
      const scrollContainer = mobileScrollContainerRef.current;
      const target = event.target as Node | null;
      const isInsideScrollableContent =
        Boolean(scrollContainer && target && scrollContainer.contains(target)) &&
        scrollContainer!.scrollHeight > scrollContainer!.clientHeight;

      if (!isInsideScrollableContent && event.cancelable) {
        event.preventDefault();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMobileMenu(true);
        return;
      }

      if (event.key === 'Tab' && mobileMenuRef.current) {
        const focusable = (
          Array.from(
            mobileMenuRef.current.querySelectorAll(
              'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          ) as HTMLElement[]
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);

        if (focusable.length === 0) return;

        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault();
          lastEl.focus({ preventScroll: true });
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault();
          firstEl.focus({ preventScroll: true });
        }
      }
    };

    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('keydown', handleKeyDown);
      rootEl.style.overflow = prevHtmlOverflow;
      rootEl.style.overscrollBehavior = prevHtmlOverscroll;
      if (!navigatedRef.current && Math.abs((window.scrollY || 0) - savedScrollY) > 1) {
        window.scrollTo({ top: savedScrollY, left: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
  }, [isOpen, closeMobileMenu]);

  // Desktop modules dropdown Escape and outside-click closing
  useEffect(() => {
    if (!isModulesOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsModulesOpen(false);
        modulesTriggerRef.current?.focus({ preventScroll: true });
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        modulesWrapperRef.current &&
        !modulesWrapperRef.current.contains(event.target as Node)
      ) {
        setIsModulesOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isModulesOpen]);

  const location = useLocation();
  const [activeHash, setActiveHash] = useState('');

  useEffect(() => {
    setActiveHash(location.hash || '');
    setIsModulesOpen(false);
    setIsOpen(false);
    setIsMobileAccordionOpen(false);
  }, [location.pathname, location.hash]);

  const isHomePage = location.pathname === '/';
  const isInsightsPage = location.pathname.startsWith('/insights') || location.pathname.startsWith('/blog');

  // Active states check (uses activeHash initialized identically on SSR and initial client hydration)
  const isHomeActive = isHomePage && (!activeHash || activeHash === '#home');
  const isAboutActive = isHomePage && activeHash === '#about';

  const modules = [
    { label: 'Clinical Operations', href: '/#product-cms' },
    { label: 'Hospital Operations', href: '/hospital-management-software' },
    { label: 'Diagnostics', href: '/#product-lab' },
    { label: 'Workforce Management', href: '/#products' },
    { label: 'Pharmacy & Inventory', href: '/#features' },
    { label: 'Analytics & Quality', href: '/#features' },
    { label: 'Revenue & Finance', href: '/#features' },
    { label: 'Platform Administration', href: '/#products' },
  ];

  const handleBookClick = () => {
    setIsOpen(false);
    setIsModulesOpen(false);
  };

  const focusRingClass =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2';

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-brand-gray-100/70 backdrop-blur-md border-b border-brand-gray-200" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20" id="navbar-inner-container">
          
          {/* LEFT: Logo */}
          <div className="flex-shrink-0 cursor-pointer" id="nav-logo-container">
            <Link to="/" id="nav-logo-link" className={`inline-block rounded-lg ${focusRingClass}`}>
              <Logo />
            </Link>
          </div>

          {/* CENTER: Navigation Links */}
          <nav className="hidden md:flex items-center space-x-9" id="desktop-nav-menu" aria-label="Main navigation">
            {/* Home link */}
            <Link
              to="/"
              className={`brand-text-xl font-sans font-medium transition-colors duration-200 rounded-md px-1 py-0.5 ${focusRingClass} ${
                isHomeActive
                  ? 'text-brand-blue-500'
                  : 'text-brand-gray-700 hover:text-brand-black'
              }`}
              id="nav-link-home"
            >
              Home
            </Link>

            {/* About link */}
            <Link
              to="/#about"
              className={`brand-text-xl font-sans font-medium transition-colors duration-200 rounded-md px-1 py-0.5 ${focusRingClass} ${
                isAboutActive
                  ? 'text-brand-blue-500'
                  : 'text-brand-gray-700 hover:text-brand-black'
              }`}
              id="nav-link-about"
            >
              About
            </Link>

            {/* Our Modules Dropdown Trigger */}
            <div
              ref={modulesWrapperRef}
              className="relative py-4"
              id="nav-module-dropdown-wrapper"
              onMouseEnter={() => setIsModulesOpen(true)}
              onMouseLeave={() => setIsModulesOpen(false)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setIsModulesOpen(false);
                }
              }}
            >
              <button
                ref={modulesTriggerRef}
                type="button"
                onClick={() => setIsModulesOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 brand-text-xl font-sans font-medium text-brand-gray-700 hover:text-brand-black transition-colors rounded-md px-1 py-0.5 cursor-pointer ${focusRingClass}`}
                id="nav-link-modules-trigger"
                aria-haspopup="true"
                aria-expanded={isModulesOpen}
                aria-controls="nav-modules-dropdown-card"
              >
                Our Modules
                <ChevronDown className={`w-4 h-4 text-brand-gray-500 transition-transform duration-250 ${isModulesOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Interaction bridge to avoid mouse-leave flickering */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-full h-3 bg-transparent" />

              {/* Dropdown Menu Overlay */}
              <AnimatePresence>
                {isModulesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[560px] bg-white rounded-2xl border border-brand-gray-200/50 shadow-[0_12px_40px_rgba(0,0,0,0.08)] p-6 z-50 pointer-events-auto"
                    id="nav-modules-dropdown-card"
                  >
                    <div className="grid grid-cols-2 gap-x-6 gap-y-3" id="dropdown-modules-grid">
                      {modules.map((m) => (
                        <Link
                          key={m.label}
                          to={m.href}
                          onClick={() => setIsModulesOpen(false)}
                          className={`block brand-text-xl font-sans font-medium text-brand-charcoal hover:text-brand-blue-500 hover:bg-brand-gray-50/60 py-2.5 px-4 rounded-xl transition-all duration-200 cursor-pointer ${focusRingClass}`}
                          id={`dropdown-item-${m.label.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        >
                          {m.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Blog link */}
            <Link
              to="/insights"
              className={`brand-text-xl font-sans font-medium transition-colors duration-200 rounded-md px-1 py-0.5 ${focusRingClass} ${
                isInsightsPage
                  ? 'text-brand-blue-500'
                  : 'text-brand-gray-700 hover:text-brand-black'
              }`}
              id="nav-link-blog"
            >
              Blog
            </Link>
          </nav>

          {/* RIGHT: CTA Button or Toggle button */}
          <div className="hidden md:flex items-center" id="nav-cta-container">
            <Link
              to="/contact?inquiry=demo"
              className={`px-5 py-2.5 bg-brand-black hover:bg-brand-gray-800 text-white font-medium brand-text-xl rounded-lg transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer inline-block ${focusRingClass}`}
              id="nav-btn-book"
              onClick={handleBookClick}
            >
              Book a Call
            </Link>
          </div>

          {/* Hamburger Menu on Mobile */}
          <div className="flex md:hidden" id="mobile-toggle-wrapper">
            <button
              ref={mobileToggleRef}
              onClick={() => setIsOpen((prev) => !prev)}
              type="button"
              className={`inline-flex items-center justify-center p-2 rounded-md text-brand-gray-700 hover:text-brand-black hover:bg-brand-gray-100 cursor-pointer ${focusRingClass}`}
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              id="nav-btn-mobile-toggle"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={isOpen ? 'close-icon' : 'menu-icon'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {isOpen ? <X className="h-6 w-6" id="icon-close" /> : <Menu className="h-6 w-6" id="icon-menu" />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>
        </div>
      </header>

      {/* MOBILE FULL-SCREEN DRAWER (rendered outside sticky/backdrop-blur header so fixed positioning always anchors to the viewport) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-[100] h-[100dvh] w-full bg-white md:hidden flex flex-col overscroll-contain"
            id="mobile-menu"
          >
            {/* Header section in Mobile Menu to align with header height */}
            <div className="h-16 md:h-20 border-b border-brand-gray-200/50 px-4 sm:px-6 flex items-center justify-between flex-shrink-0">
              <Logo id="mobile-nav-logo" />
              <button
                ref={mobileCloseRef}
                onClick={() => closeMobileMenu(true)}
                type="button"
                aria-label="Close navigation menu"
                className={`inline-flex items-center justify-center p-2 rounded-md text-brand-gray-700 hover:text-brand-black hover:bg-brand-gray-100 cursor-pointer ${focusRingClass}`}
                id="nav-btn-mobile-overlay-close"
              >
                <motion.div
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-6 w-6" />
                </motion.div>
              </button>
            </div>

            {/* Menu options with sequential flow */}
            <div
              ref={mobileScrollContainerRef}
              className="flex-1 flex flex-col justify-between px-6 sm:px-10 py-8 overflow-y-auto overscroll-contain"
            >
              <nav className="flex flex-col space-y-5" aria-label="Mobile navigation links">
                
                {/* Home link */}
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05, duration: 0.3 }}
                >
                  <Link
                    to="/"
                    onClick={handleMobileLinkClick}
                    className={`text-xl font-serif tracking-tight block py-1 rounded-md transition-colors ${focusRingClass} ${
                      isHomeActive ? 'text-brand-blue-500 font-semibold' : 'text-brand-gray-800 hover:text-brand-black'
                    }`}
                    id="mobile-nav-link-home"
                  >
                    Home
                  </Link>
                </motion.div>

                {/* About link */}
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1, duration: 0.3 }}
                >
                  <Link
                    to="/#about"
                    onClick={handleMobileLinkClick}
                    className={`text-xl font-serif tracking-tight block py-1 rounded-md transition-colors ${focusRingClass} ${
                      isAboutActive ? 'text-brand-blue-500 font-semibold' : 'text-brand-gray-800 hover:text-brand-black'
                    }`}
                    id="mobile-nav-link-about"
                  >
                    About
                  </Link>
                </motion.div>

                {/* Our Modules Accordion */}
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15, duration: 0.3 }}
                  className="flex flex-col"
                >
                  <button
                    onClick={() => setIsMobileAccordionOpen(!isMobileAccordionOpen)}
                    type="button"
                    aria-expanded={isMobileAccordionOpen}
                    aria-controls="mobile-accordion-content"
                    className={`w-full flex items-center justify-between text-xl font-serif tracking-tight text-brand-gray-800 hover:text-brand-black py-1 rounded-md cursor-pointer ${focusRingClass}`}
                    id="mobile-accordion-trigger"
                  >
                    <span>Our Modules</span>
                    <ChevronDown className={`w-5 h-5 text-brand-gray-500 transition-transform duration-250 ${isMobileAccordionOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isMobileAccordionOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden pl-4 flex flex-col space-y-3 pt-2.5 border-l border-brand-gray-200"
                        id="mobile-accordion-content"
                      >
                        {modules.map((m) => (
                          <Link
                            key={m.label}
                            to={m.href}
                            onClick={handleMobileLinkClick}
                            className={`brand-text-xl font-sans text-brand-gray-600 hover:text-brand-blue-500 transition-colors block py-0.5 rounded-md ${focusRingClass}`}
                            id={`mobile-accordion-item-${m.label.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                          >
                            {m.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Blog link */}
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                >
                  <Link
                    to="/insights"
                    onClick={handleMobileLinkClick}
                    className={`block py-1 rounded-md transition-colors text-xl font-serif tracking-tight ${focusRingClass} ${
                      isInsightsPage ? 'text-brand-blue-500 font-semibold' : 'text-brand-gray-800 hover:text-brand-black'
                    }`}
                    id="mobile-nav-link-blog"
                  >
                    Blog
                  </Link>
                </motion.div>
              </nav>

              {/* Book a Call Button Footer in Mobile Panel */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.3 }}
                className="pt-6 border-t border-brand-gray-100 flex flex-col"
              >
                <Link
                  to="/contact?inquiry=demo"
                  onClick={handleMobileLinkClick}
                  className={`flex items-center justify-center w-full px-6 py-3.5 bg-brand-black hover:bg-brand-gray-800 text-white rounded-lg shadow-sm transition-all duration-200 cursor-pointer brand-text-xl-medium ${focusRingClass}`}
                  id="mobile-nav-btn-book"
                >
                  Book a Call
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
