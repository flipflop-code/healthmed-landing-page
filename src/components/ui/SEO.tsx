/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { DEFAULT_SOCIAL_IMAGE } from '../../data/routeMetadata';

interface SEOProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogType?: string;
  ogImage?: string;
  robots?: string;
  schema?: unknown;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string) {
  document.querySelectorAll(`meta[${attr}="${key}"]`).forEach((el) => el.remove());
}

export default function SEO({
  title,
  description,
  canonicalUrl,
  ogType = 'website',
  ogImage = DEFAULT_SOCIAL_IMAGE,
  robots = 'index, follow',
  schema,
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);

    // Canonical link
    const canonicalLinks = document.querySelectorAll('link[rel="canonical"]');
    if (canonicalUrl) {
      if (canonicalLinks.length > 0) {
        canonicalLinks[0].setAttribute('href', canonicalUrl);
        for (let i = 1; i < canonicalLinks.length; i++) {
          canonicalLinks[i].remove();
        }
      } else {
        const link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        link.setAttribute('href', canonicalUrl);
        document.head.appendChild(link);
      }
    } else {
      canonicalLinks.forEach((el) => el.remove());
    }

    // Open Graph metadata
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:image', ogImage || DEFAULT_SOCIAL_IMAGE);
    if (canonicalUrl) {
      upsertMeta('property', 'og:url', canonicalUrl);
    } else {
      removeMeta('property', 'og:url');
    }

    // Twitter Card metadata
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage || DEFAULT_SOCIAL_IMAGE);
    if (canonicalUrl) {
      upsertMeta('name', 'twitter:url', canonicalUrl);
    } else {
      removeMeta('name', 'twitter:url');
    }

    // Single isolated JSON-LD script management
    const existingSchemas = Array.from(
      document.head.querySelectorAll('script[type="application/ld+json"]')
    );

    if (schema) {
      const serialized = JSON.stringify(schema);
      const targetScript =
        (document.getElementById('page-seo-schema') as HTMLScriptElement | null) ||
        (existingSchemas[0] as HTMLScriptElement | undefined) ||
        document.createElement('script');

      targetScript.type = 'application/ld+json';
      targetScript.id = 'page-seo-schema';
      if (targetScript.textContent !== serialized) {
        targetScript.textContent = serialized;
      }
      if (!targetScript.parentNode) {
        document.head.appendChild(targetScript);
      }

      // Remove any duplicate JSON-LD scripts (e.g., legacy #dynamic-page-seo-schema)
      for (const node of existingSchemas) {
        if (node !== targetScript) {
          node.remove();
        }
      }
    } else {
      for (const node of existingSchemas) {
        node.remove();
      }
    }
  }, [title, description, canonicalUrl, ogType, ogImage, robots, schema]);

  return null;
}
