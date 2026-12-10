import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import compression from 'compression';
import express from 'express';

const isBundledServer =
  typeof __filename === 'string' && path.basename(__filename) === 'server.cjs';
const isProduction = process.env.NODE_ENV === 'production' || isBundledServer;

function resolvePort(): number {
  const portFlagIndex = process.argv.indexOf('--port');
  if (portFlagIndex !== -1) {
    const cliPort = Number(process.argv[portFlagIndex + 1]);
    if (Number.isInteger(cliPort) && cliPort > 0) {
      return cliPort;
    }
  }

  // Inside the AI Studio dev container, nginx occupies PORT (8080) and proxies to DEFAULT_APP_PORT (3000).
  // In Cloud Run / standalone production (no NGINX_PORT), bind to process.env.PORT (e.g. 8080).
  if (!isProduction || process.env.NGINX_PORT) {
    return Number(process.env.DEFAULT_APP_PORT) || 3000;
  }

  return Number(process.env.PORT) || 3000;
}

const PORT = resolvePort();
const app = express();

// Remove Express fingerprint header in all environments
app.disable('x-powered-by');

// Staged production CSP:
// 1) Enforced structural directives with zero risk to GTM, Google Fonts, external media, or inline styles/scripts.
// 2) Full resource allowlist in Report-Only to validate dynamic GTM container tags safely before enforcing.
const ENFORCED_CSP = [
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
].join('; ');

const REPORT_ONLY_CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://tagmanager.google.com https://www.google-analytics.com https://ssl.google-analytics.com https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://tagmanager.google.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: https://images.unsplash.com https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.googletagmanager.com https://ssl.gstatic.com https://www.gstatic.com",
  "media-src 'self' https://upload.wikimedia.org",
  "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://stats.g.doubleclick.net https://www.google.com/recaptcha/",
  "frame-src 'self' https://www.googletagmanager.com https://www.google.com/recaptcha/",
].join('; ');

const HASHED_ASSET_REGEX =
  /-[A-Za-z0-9_-]{8}\.(js|css|mjs|webp|png|jpg|jpeg|gif|svg|woff2?|ttf|eot|avif)$/i;

async function createServer() {
  let vite: any = null;
  let prodTemplate: string | null = null;
  let prodServerModule: {
    render: (url: string) => string;
    isValidRoute?: (url: string) => boolean;
    applyRouteMetadata?: (html: string, url: string) => string;
  } | null = null;

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    // 1. Production HTTP security headers (applied across static assets, API, SSR, and 404 responses)
    app.use((_req, res, next) => {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
      res.setHeader('X-Frame-Options', 'SAMEORIGIN');
      res.setHeader(
        'Permissions-Policy',
        'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
      );
      res.setHeader('Content-Security-Policy', ENFORCED_CSP);
      res.setHeader('Content-Security-Policy-Report-Only', REPORT_ONLY_CSP);
      next();
    });

    // 2. Production response compression (gzip/deflate for text-based responses >= 1024 bytes)
    app.use(
      compression({
        threshold: 1024,
        filter: (req, res) => {
          const contentType = String(res.getHeader('Content-Type') || '');
          if (/icon/i.test(contentType) || req.path.toLowerCase().endsWith('.ico')) {
            return false;
          }
          return compression.filter(req, res);
        },
      })
    );

    const cwdDistPath = path.resolve(process.cwd(), 'dist');
    const bundledDistPath =
      typeof __dirname === 'string' ? path.resolve(__dirname) : cwdDistPath;
    const clientDistPath = fs.existsSync(
      path.resolve(cwdDistPath, 'server/entry-server.js')
    )
      ? cwdDistPath
      : bundledDistPath;
    const distAssetsPrefix = path.resolve(clientDistPath, 'assets') + path.sep;
    const ssrTemplatePath = path.resolve(clientDistPath, '.ssr-template.html');
    const fallbackIndexPath = path.resolve(clientDistPath, 'index.html');
    const templateFilePath = fs.existsSync(ssrTemplatePath)
      ? ssrTemplatePath
      : fallbackIndexPath;

    prodTemplate = fs.readFileSync(templateFilePath, 'utf-8');
    if (!prodTemplate.includes('<div id="root"></div>')) {
      throw new Error(
        `Clean SSR template missing <div id="root"></div> placeholder: ${templateFilePath}`
      );
    }

    const serverBundlePath = path.resolve(clientDistPath, 'server/entry-server.js');
    prodServerModule = await import(pathToFileURL(serverBundlePath).href);

    // 3. Static asset serving with route-directory redirects disabled & tiered Cache-Control policies
    app.use(
      express.static(clientDistPath, {
        index: false,
        redirect: false,
        etag: true,
        lastModified: true,
        setHeaders: (res, filePath) => {
          const resolved = path.resolve(filePath);
          const basename = path.basename(resolved);

          if (resolved.startsWith(distAssetsPrefix) && HASHED_ASSET_REGEX.test(basename)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
            return;
          }

          if (/\.(html|htm)$/i.test(basename)) {
            res.setHeader('Cache-Control', 'no-cache, must-revalidate');
            return;
          }

          if (/^(robots\.txt|sitemap\.xml|manifest\.json)$/i.test(basename)) {
            res.setHeader('Cache-Control', 'public, max-age=3600, must-revalidate');
            return;
          }

          if (/\.(woff2?|ttf|otf|eot)$/i.test(basename)) {
            res.setHeader('Cache-Control', 'public, max-age=604800');
            return;
          }

          if (/\.(png|jpg|jpeg|gif|svg|ico|webp|avif|mp4|webm)$/i.test(basename)) {
            res.setHeader(
              'Cache-Control',
              'public, max-age=86400, stale-while-revalidate=604800'
            );
            return;
          }

          res.setHeader('Cache-Control', 'public, max-age=3600');
        },
      })
    );
  }

  // Health check API route
  app.get('/api/health', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ status: 'ok', ssr: true });
  });

  // 4. Serve SSR-rendered pages for all incoming GET routes
  app.get('*', async (req, res, next) => {
    const url = req.originalUrl;
    const pathname = url.split('?')[0];

    // Ignore asset/api requests that weren't resolved by static middleware
    if (
      pathname.startsWith('/api/') ||
      pathname.match(
        /\.(png|jpg|jpeg|gif|svg|ico|webp|avif|mp4|webm|css|js|mjs|map|json|txt|xml|woff|woff2|ttf|eot)$/i
      )
    ) {
      return next();
    }

    try {
      let template: string;
      let render: (url: string) => string;
      let isValidRoute: ((url: string) => boolean) | undefined;
      let applyRouteMetadata: ((html: string, url: string) => string) | undefined;

      if (!isProduction) {
        // In development: read index.html from root, apply Vite HTML transforms, and load entry-server module
        const indexPath = path.resolve(process.cwd(), 'index.html');
        template = fs.readFileSync(indexPath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        const serverModule = await vite.ssrLoadModule('/src/entry-server.tsx');
        render = serverModule.render;
        isValidRoute = serverModule.isValidRoute;
        applyRouteMetadata = serverModule.applyRouteMetadata;
      } else {
        // In production: reuse pre-loaded clean SSR shell template and compiled SSR bundle
        template = prodTemplate!;
        render = prodServerModule!.render;
        isValidRoute = prodServerModule!.isValidRoute;
        applyRouteMetadata = prodServerModule!.applyRouteMetadata;
      }

      const valid = isValidRoute ? isValidRoute(url) : true;
      const statusCode = valid ? 200 : 404;
      const appHtml = render(url);

      // Inject rendered HTML into clean root container
      let html = template.replace(
        '<div id="root"></div>',
        () => `<div id="root">${appHtml}</div>`
      );

      if (applyRouteMetadata) {
        html = applyRouteMetadata(html, valid ? url : '/404');
      }

      const responseHeaders: Record<string, string> = {
        'Content-Type': 'text/html; charset=utf-8',
      };
      if (isProduction) {
        responseHeaders['Cache-Control'] = 'no-cache, must-revalidate';
      }

      res.status(statusCode).set(responseHeaders).end(html);
    } catch (e: any) {
      if (!isProduction && vite) {
        vite.ssrFixStacktrace(e);
      }
      console.error('SSR render error for url', url, ':', e);
      res.status(500).end(e.stack || e.message);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT} [mode: ${isProduction ? 'production' : 'development'}]`);
  });
}

createServer();
