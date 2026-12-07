/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger.js';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface FadeInOptions {
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  ease?: string;
}

interface ScrollRevealOptions extends FadeInOptions {
  start?: string;
  once?: boolean;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function resolveElements(
  target: string | HTMLElement | (HTMLElement | null)[] | null
): HTMLElement[] {
  if (typeof document === 'undefined' || !target) return [];
  if (typeof target === 'string') {
    return Array.from(document.querySelectorAll<HTMLElement>(target));
  }
  if (Array.isArray(target)) {
    return target.filter((el): el is HTMLElement => Boolean(el));
  }
  return [target];
}

/**
 * Reusable GSAP hook for subtle mount motion without hiding SSR-rendered content at opacity: 0.
 */
export function useGsapFadeIn(
  target: string | HTMLElement | (HTMLElement | null)[] | null,
  options: FadeInOptions = {},
  dependencies: any[] = []
) {
  useEffect(() => {
    if (!target || prefersReducedMotion()) return;

    const elements = resolveElements(target);
    if (elements.length === 0) return;

    const {
      y = 12,
      duration = 0.5,
      stagger = 0.08,
      delay = 0,
      ease = 'power3.out',
    } = options;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        elements,
        { y },
        {
          y: 0,
          duration,
          stagger,
          delay,
          ease,
          force3D: true,
          clearProps: 'transform',
        }
      );
    });

    return () => {
      ctx.revert();
    };
  }, dependencies);
}

/**
 * Reusable GSAP hook to animate below-the-fold elements using ScrollTrigger without flashing visible content.
 */
export function useGsapScrollReveal(
  target: string | HTMLElement | (HTMLElement | null)[] | null,
  trigger: string | HTMLElement | null,
  options: ScrollRevealOptions = {},
  dependencies: any[] = []
) {
  useEffect(() => {
    if (!target || !trigger || prefersReducedMotion()) return;

    const elements = resolveElements(target);
    const triggerEl =
      typeof trigger === 'string'
        ? document.querySelector<HTMLElement>(trigger)
        : trigger;

    if (elements.length === 0 || !triggerEl) return;

    const {
      y = 32,
      duration = 0.75,
      stagger = 0.08,
      ease = 'power3.out',
      start = 'top 85%',
      once = true,
    } = options;

    let ctx: gsap.Context | null = null;
    const rafId = window.requestAnimationFrame(() => {
      // Batch layout read in rAF before any GSAP inline style mutations
      const viewportThreshold = window.innerHeight * 0.92;
      const rect = triggerEl.getBoundingClientRect();
      if (rect.top < viewportThreshold) {
        return;
      }

      ctx = gsap.context(() => {
        gsap.fromTo(
          elements,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            stagger,
            ease,
            force3D: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: triggerEl,
              start,
              toggleActions: 'play none none none',
              once,
            },
          }
        );
      });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx?.revert();
    };
  }, dependencies);
}
