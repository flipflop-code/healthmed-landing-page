/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import AppRoutes, { RoutePageMap } from './AppRoutes';
import Home from './pages/Home';
import Contact from './pages/Contact';
import Insights from './pages/Insights';
import BlogDetails from './pages/BlogDetails';
import HospitalManagementSoftware from './pages/HospitalManagementSoftware';
import ClinicalManagementSoftware from './pages/ClinicalManagementSoftware';
import LabManagementSoftware from './pages/LabManagementSoftware';
import NotFound from './pages/NotFound';
import { getBlogBySlug } from './data/blogs';
import {
  HOSPITAL_MANAGEMENT_ROUTE,
  hospitalManagementSEO,
  hospitalManagementSchema,
} from './data/hospitalManagementSoftware';
import {
  CLINICAL_MANAGEMENT_ROUTE,
  clinicalManagementSEO,
  clinicalManagementSchema,
} from './data/clinicalManagementSoftware';
import {
  LAB_MANAGEMENT_ROUTE,
  labManagementSEO,
  labManagementSchema,
} from './data/labManagementSoftware';
import {
  DEFAULT_SOCIAL_IMAGE,
  RouteSEOData,
  contactSEO,
  getBlogArticleSEO,
  insightsSEO,
  notFoundSEO,
} from './data/routeMetadata';

function normalizePathname(url: string): string {
  const rawPath = url.split('?')[0].split('#')[0];
  return rawPath !== '/' ? rawPath.replace(/\/+$/, '') : '/';
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function isValidRoute(url: string): boolean {
  const pathname = normalizePathname(url);

  if (
    pathname === '/' ||
    pathname === '/contact' ||
    pathname === '/insights' ||
    pathname === '/blog' ||
    pathname === HOSPITAL_MANAGEMENT_ROUTE ||
    pathname === CLINICAL_MANAGEMENT_ROUTE ||
    pathname === LAB_MANAGEMENT_ROUTE
  ) {
    return true;
  }

  const blogMatch = pathname.match(/^\/(?:insights|blog)\/([^/]+)$/);
  if (blogMatch) {
    return Boolean(getBlogBySlug(decodeURIComponent(blogMatch[1])));
  }

  return false;
}

function resolveRouteSEO(pathname: string): RouteSEOData | null {
  if (pathname === '/') {
    // Homepage uses index.html Stage 2A metadata & schema directly
    return null;
  }

  if (pathname === HOSPITAL_MANAGEMENT_ROUTE) {
    return {
      title: hospitalManagementSEO.title,
      description: hospitalManagementSEO.description,
      canonicalUrl: hospitalManagementSEO.canonicalUrl,
      robots: 'index, follow',
      ogType: 'website',
      ogUrl: hospitalManagementSEO.canonicalUrl,
      ogImage: DEFAULT_SOCIAL_IMAGE,
      ogSiteName: 'HealthMed',
      twitterCard: 'summary_large_image',
      schema: hospitalManagementSchema,
    };
  }

  if (pathname === CLINICAL_MANAGEMENT_ROUTE) {
    return {
      title: clinicalManagementSEO.title,
      description: clinicalManagementSEO.description,
      canonicalUrl: clinicalManagementSEO.canonicalUrl,
      robots: 'index, follow',
      ogType: 'website',
      ogUrl: clinicalManagementSEO.canonicalUrl,
      ogImage: DEFAULT_SOCIAL_IMAGE,
      ogSiteName: 'HealthMed',
      twitterCard: 'summary_large_image',
      schema: clinicalManagementSchema,
    };
  }

  if (pathname === LAB_MANAGEMENT_ROUTE) {
    return {
      title: labManagementSEO.title,
      description: labManagementSEO.description,
      canonicalUrl: labManagementSEO.canonicalUrl,
      robots: 'index, follow',
      ogType: 'website',
      ogUrl: labManagementSEO.canonicalUrl,
      ogImage: DEFAULT_SOCIAL_IMAGE,
      ogSiteName: 'HealthMed',
      twitterCard: 'summary_large_image',
      schema: labManagementSchema,
    };
  }

  if (pathname === '/contact') {
    return contactSEO;
  }

  if (pathname === '/insights' || pathname === '/blog') {
    return insightsSEO;
  }

  const blogMatch = pathname.match(/^\/(?:insights|blog)\/([^/]+)$/);
  if (blogMatch) {
    const post = getBlogBySlug(decodeURIComponent(blogMatch[1]));
    if (post) {
      return getBlogArticleSEO(post);
    }
  }

  return notFoundSEO;
}

function applyMetadataToHtml(html: string, seo: RouteSEOData): string {
  const title = escapeHtmlAttr(seo.title);
  const description = escapeHtmlAttr(seo.description);
  const robots = escapeHtmlAttr(seo.robots);
  const ogType = escapeHtmlAttr(seo.ogType);
  const ogImage = escapeHtmlAttr(seo.ogImage);

  let nextHtml = html
    .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${title}</title>`)
    .replace(
      /(<meta\s+name=["']description["']\s+content=["'])[^"']*(["'][^>]*>)/i,
      (_m, p1, p2) => `${p1}${description}${p2}`
    )
    .replace(
      /(<meta\s+name=["']robots["']\s+content=["'])[^"']*(["'][^>]*>)/i,
      (_m, p1, p2) => `${p1}${robots}${p2}`
    )
    .replace(
      /(<meta\s+property=["']og:title["']\s+content=["'])[^"']*(["'][^>]*>)/i,
      (_m, p1, p2) => `${p1}${title}${p2}`
    )
    .replace(
      /(<meta\s+property=["']og:description["']\s+content=["'])[^"']*(["'][^>]*>)/i,
      (_m, p1, p2) => `${p1}${description}${p2}`
    )
    .replace(
      /(<meta\s+property=["']og:type["']\s+content=["'])[^"']*(["'][^>]*>)/i,
      (_m, p1, p2) => `${p1}${ogType}${p2}`
    )
    .replace(
      /(<meta\s+property=["']og:image["']\s+content=["'])[^"']*(["'][^>]*>)/i,
      (_m, p1, p2) => `${p1}${ogImage}${p2}`
    )
    .replace(
      /(<meta\s+name=["']twitter:title["']\s+content=["'])[^"']*(["'][^>]*>)/i,
      (_m, p1, p2) => `${p1}${title}${p2}`
    )
    .replace(
      /(<meta\s+name=["']twitter:description["']\s+content=["'])[^"']*(["'][^>]*>)/i,
      (_m, p1, p2) => `${p1}${description}${p2}`
    )
    .replace(
      /(<meta\s+name=["']twitter:image["']\s+content=["'])[^"']*(["'][^>]*>)/i,
      (_m, p1, p2) => `${p1}${ogImage}${p2}`
    );

  if (seo.canonicalUrl) {
    const canonicalUrl = escapeHtmlAttr(seo.canonicalUrl);
    nextHtml = nextHtml.replace(
      /(<link\s+rel=["']canonical["']\s+href=["'])[^"']*(["'][^>]*>)/i,
      (_m, p1, p2) => `${p1}${canonicalUrl}${p2}`
    );
  } else {
    nextHtml = nextHtml.replace(
      /[ \t]*<link\s+rel=["']canonical["'][^>]*>\r?\n?/gi,
      ''
    );
  }

  if (seo.ogUrl) {
    const ogUrl = escapeHtmlAttr(seo.ogUrl);
    nextHtml = nextHtml
      .replace(
        /(<meta\s+property=["']og:url["']\s+content=["'])[^"']*(["'][^>]*>)/i,
        (_m, p1, p2) => `${p1}${ogUrl}${p2}`
      )
      .replace(
        /(<meta\s+name=["']twitter:url["']\s+content=["'])[^"']*(["'][^>]*>)/i,
        (_m, p1, p2) => `${p1}${ogUrl}${p2}`
      );
  } else {
    nextHtml = nextHtml
      .replace(
        /[ \t]*<meta\s+property=["']og:url["'][^>]*>\r?\n?/gi,
        ''
      )
      .replace(
        /[ \t]*<meta\s+name=["']twitter:url["'][^>]*>\r?\n?/gi,
        ''
      );
  }

  if (seo.schema) {
    const safeJson = JSON.stringify(seo.schema).replace(/</g, '\\u003c');
    nextHtml = nextHtml.replace(
      /<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/i,
      () =>
        `<script type="application/ld+json" id="page-seo-schema">${safeJson}</script>`
    );
  } else {
    nextHtml = nextHtml.replace(
      /[ \t]*<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>\r?\n?/gi,
      ''
    );
  }

  return nextHtml;
}

export function applyRouteMetadata(html: string, url: string): string {
  const pathname = normalizePathname(url);
  const seo = resolveRouteSEO(pathname);

  if (!seo) {
    return html;
  }

  return applyMetadataToHtml(html, seo);
}

const SSR_PAGES: RoutePageMap = {
  Home,
  Contact,
  Insights,
  BlogDetails,
  HospitalManagementSoftware,
  ClinicalManagementSoftware,
  LabManagementSoftware,
  NotFound,
};

export function render(url: string) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppRoutes initialPages={SSR_PAGES} />
      </StaticRouter>
    </React.StrictMode>
  );
}
