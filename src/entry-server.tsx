/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import AppRoutes from './AppRoutes';
import { getBlogBySlug } from './data/blogs';
import {
  HOSPITAL_MANAGEMENT_ROUTE,
  hospitalManagementSEO,
  hospitalManagementSchema,
} from './data/hospitalManagementSoftware';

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
    pathname === HOSPITAL_MANAGEMENT_ROUTE
  ) {
    return true;
  }

  const blogMatch = pathname.match(/^\/(?:insights|blog)\/([^/]+)$/);
  if (blogMatch) {
    return Boolean(getBlogBySlug(decodeURIComponent(blogMatch[1])));
  }

  return false;
}

export function applyRouteMetadata(html: string, url: string): string {
  const pathname = normalizePathname(url);

  if (pathname !== HOSPITAL_MANAGEMENT_ROUTE) {
    return html;
  }

  const title = escapeHtmlAttr(hospitalManagementSEO.title);
  const description = escapeHtmlAttr(hospitalManagementSEO.description);
  const canonicalUrl = escapeHtmlAttr(hospitalManagementSEO.canonicalUrl);
  const schemaJson = JSON.stringify(hospitalManagementSchema);

  return html
    .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${title}</title>`)
    .replace(
      /(<meta\s+name=["']description["']\s+content=["'])[^"']*(["'][^>]*>)/i,
      (_m, p1, p2) => `${p1}${description}${p2}`
    )
    .replace(
      /(<link\s+rel=["']canonical["']\s+href=["'])[^"']*(["'][^>]*>)/i,
      (_m, p1, p2) => `${p1}${canonicalUrl}${p2}`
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
      /(<meta\s+property=["']og:url["']\s+content=["'])[^"']*(["'][^>]*>)/i,
      (_m, p1, p2) => `${p1}${canonicalUrl}${p2}`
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
      /<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/i,
      () => `<script type="application/ld+json">${schemaJson}</script>`
    );
}

export function render(url: string) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </React.StrictMode>
  );
}
