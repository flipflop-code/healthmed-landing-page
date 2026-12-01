/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

interface AnimatedCounterProps {
  value: number | string;
  suffix?: string;
  duration?: number;
  decimals?: number;
  className?: string;
  id?: string;
}

/**
 * Parses any numeric value followed by trailing non-numeric suffix characters.
 */
function parseValueAndSuffix(value: number | string, propSuffix?: string) {
  const valStr = String(value);
  const match = valStr.match(/^([\d.]+)(.*)$/);
  if (!match) {
    return {
      num: 0,
      suffix: propSuffix || valStr,
      decimals: 0
    };
  }

  const num = parseFloat(match[1]);
  const parsedSuffix = match[2] || '';
  const detectedDecimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;

  return {
    num,
    suffix: propSuffix !== undefined ? propSuffix : parsedSuffix,
    decimals: detectedDecimals
  };
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  suffix: propSuffix,
  duration = 4,
  decimals,
  className = '',
  id
}) => {
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const { num, suffix, decimals: parsedDecimals } = parseValueAndSuffix(value, propSuffix);
    const finalDecimals = decimals !== undefined ? decimals : parsedDecimals;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      el.textContent = num.toFixed(finalDecimals) + suffix;
      return;
    }

    let rafId = 0;
    let hasAnimated = false;

    const startAnimation = () => {
      if (hasAnimated) return;
      hasAnimated = true;

      const durationMs = Math.max(300, duration * 1000);
      let startTime: number | null = null;

      const step = (timestamp: number) => {
        if (startTime === null) {
          startTime = timestamp;
          el.textContent = (0).toFixed(finalDecimals) + suffix;
        }
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        // power2.out deceleration curve
        const eased = 1 - Math.pow(1 - progress, 2);
        const current = num * eased;

        if (progress < 1) {
          el.textContent = current.toFixed(finalDecimals) + suffix;
          rafId = window.requestAnimationFrame(step);
        } else {
          el.textContent = num.toFixed(finalDecimals) + suffix;
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            startAnimation();
            break;
          }
        }
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.01 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [value, propSuffix, duration, decimals]);

  return (
    <span ref={elementRef} className={className} id={id}>
      {value}
      {propSuffix}
    </span>
  );
};

export default AnimatedCounter;
