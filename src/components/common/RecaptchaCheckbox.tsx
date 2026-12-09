/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { AlertCircle } from 'lucide-react';

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      render: (
        container: HTMLElement,
        parameters: {
          sitekey: string;
          theme?: 'light' | 'dark';
          size?: 'normal' | 'compact';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
      getResponse: (widgetId?: number) => string;
    };
    __hmRecaptchaOnLoad?: () => void;
  }
}

export interface RecaptchaCheckboxHandle {
  reset: () => void;
}

interface RecaptchaCheckboxProps {
  siteKey: string;
  onTokenChange: (token: string | null) => void;
  onExpired?: () => void;
  onError?: () => void;
  id?: string;
}

const RECAPTCHA_SCRIPT_SRC =
  'https://www.google.com/recaptcha/api.js?onload=__hmRecaptchaOnLoad&render=explicit';

let recaptchaScriptPromise: Promise<NonNullable<Window['grecaptcha']>> | null =
  null;

function loadRecaptchaApi(): Promise<NonNullable<Window['grecaptcha']>> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('reCAPTCHA requires a browser environment.'));
  }

  if (window.grecaptcha && typeof window.grecaptcha.render === 'function') {
    return Promise.resolve(window.grecaptcha);
  }

  if (recaptchaScriptPromise) {
    return recaptchaScriptPromise;
  }

  recaptchaScriptPromise = new Promise((resolve, reject) => {
    const resolveWhenReady = () => {
      if (window.grecaptcha && typeof window.grecaptcha.ready === 'function') {
        window.grecaptcha.ready(() => {
          if (window.grecaptcha) {
            resolve(window.grecaptcha);
          } else {
            recaptchaScriptPromise = null;
            reject(new Error('reCAPTCHA failed to initialize.'));
          }
        });
      } else if (
        window.grecaptcha &&
        typeof window.grecaptcha.render === 'function'
      ) {
        resolve(window.grecaptcha);
      } else {
        recaptchaScriptPromise = null;
        reject(new Error('reCAPTCHA API unavailable after script load.'));
      }
    };

    window.__hmRecaptchaOnLoad = resolveWhenReady;

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-hm-recaptcha="true"]'
    );
    if (existingScript) {
      if (window.grecaptcha && typeof window.grecaptcha.render === 'function') {
        resolveWhenReady();
      }
      return;
    }

    const script = document.createElement('script');
    script.src = RECAPTCHA_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.dataset.hmRecaptcha = 'true';
    script.onerror = () => {
      recaptchaScriptPromise = null;
      reject(new Error('Failed to load Google reCAPTCHA script.'));
    };

    document.head.appendChild(script);
  });

  return recaptchaScriptPromise;
}

export const RecaptchaCheckbox = forwardRef<
  RecaptchaCheckboxHandle,
  RecaptchaCheckboxProps
>(function RecaptchaCheckbox(
  { siteKey, onTokenChange, onExpired, onError, id = 'contact-recaptcha' },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const callbacksRef = useRef({ onTokenChange, onExpired, onError });
  callbacksRef.current = { onTokenChange, onExpired, onError };

  const [widgetState, setWidgetState] = useState<
    'idle' | 'loading' | 'ready' | 'load-error'
  >(siteKey ? 'loading' : 'idle');

  useImperativeHandle(
    ref,
    () => ({
      reset: () => {
        if (
          typeof window !== 'undefined' &&
          window.grecaptcha &&
          widgetIdRef.current !== null
        ) {
          try {
            window.grecaptcha.reset(widgetIdRef.current);
          } catch {
            // Ignore reset errors if widget is no longer attached
          }
        }
        callbacksRef.current.onTokenChange(null);
      },
    }),
    []
  );

  useEffect(() => {
    const trimmedKey = siteKey.trim();
    const container = containerRef.current;

    if (!trimmedKey || !container) {
      setWidgetState('idle');
      return;
    }

    let cancelled = false;
    setWidgetState('loading');

    loadRecaptchaApi()
      .then((grecaptcha) => {
        if (cancelled || !containerRef.current) return;

        const host = document.createElement('div');
        containerRef.current.replaceChildren(host);

        const widgetSize: 'normal' | 'compact' =
          window.innerWidth < 400 ? 'compact' : 'normal';

        widgetIdRef.current = grecaptcha.render(host, {
          sitekey: trimmedKey,
          theme: 'light',
          size: widgetSize,
          callback: (token: string) => {
            callbacksRef.current.onTokenChange(token || null);
          },
          'expired-callback': () => {
            callbacksRef.current.onTokenChange(null);
            callbacksRef.current.onExpired?.();
          },
          'error-callback': () => {
            callbacksRef.current.onTokenChange(null);
            callbacksRef.current.onError?.();
          },
        });

        setWidgetState('ready');
      })
      .catch(() => {
        if (cancelled) return;
        setWidgetState('load-error');
        callbacksRef.current.onTokenChange(null);
        callbacksRef.current.onError?.();
      });

    return () => {
      cancelled = true;
      widgetIdRef.current = null;
      containerRef.current?.replaceChildren();
    };
  }, [siteKey]);

  if (!siteKey.trim()) {
    return (
      <div
        id={`${id}-config-warning`}
        role="status"
        aria-live="polite"
        className="flex items-start gap-2.5 p-[var(--space-md)] bg-[#fffbeb] text-[#92400e] border border-[#fde68a] rounded-[var(--radius-xl)] brand-text-xl"
      >
        <AlertCircle
          className="h-5 w-5 shrink-0 mt-0.5 text-[#b45309]"
          aria-hidden="true"
        />
        <div>
          <p className="font-medium">
            reCAPTCHA verification is not configured.
          </p>
          <p className="text-sm mt-0.5 text-[#78350f]">
            Set <code className="font-mono">VITE_RECAPTCHA_SITE_KEY</code> in your
            environment to enable the &ldquo;I&apos;m not a robot&rdquo; checkbox.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div id={id} className="flex flex-col gap-[var(--space-xs)]">
      <div className="min-h-[78px] flex items-center justify-start p-3 sm:p-3.5 bg-[var(--color-brand-gray-50)] border border-[var(--color-border)] rounded-[var(--radius-xl)] overflow-x-auto">
        {widgetState === 'loading' && (
          <span className="brand-text-xl text-[var(--color-brand-gray-600)]">
            Loading verification check…
          </span>
        )}
        {widgetState === 'load-error' && (
          <span className="brand-text-xl text-[#991b1b]">
            Could not load Google reCAPTCHA. Please check your connection or script blocker and reload the page.
          </span>
        )}
        <div
          ref={containerRef}
          className={widgetState === 'ready' ? 'block' : 'hidden'}
        />
      </div>
    </div>
  );
});

export default RecaptchaCheckbox;
