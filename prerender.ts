import fs from 'node:fs';
import path from 'node:path';
import { blogs, featuredBlog } from './src/data/blogs';

interface ManifestEntry {
  file: string;
  imports?: string[];
  assets?: string[];
}

function getRouteEntryKey(url: string): string {
  if (url === '/') return 'src/pages/Home.tsx';
  if (url === '/contact') return 'src/pages/Contact.tsx';
  if (url === '/insights' || url === '/blog') return 'src/pages/Insights.tsx';
  if (url === '/hospital-management-software') return 'src/pages/HospitalManagementSoftware.tsx';
  if (url === '/clinical-management-software') return 'src/pages/ClinicalManagementSoftware.tsx';
  if (url === '/lab-management-software') return 'src/pages/LabManagementSoftware.tsx';
  if (/^\/(?:insights|blog)\/[^/]+$/.test(url)) return 'src/pages/BlogDetails.tsx';
  return 'src/pages/NotFound.tsx';
}

function collectPreloadFiles(
  manifest: Record<string, ManifestEntry>,
  entryKey: string
): string[] {
  const visited = new Set<string>();
  const files: string[] = [];

  const visit = (key: string) => {
    if (visited.has(key)) return;
    visited.add(key);
    const entry = manifest[key];
    if (!entry) return;
    if (entry.file) {
      files.push(`/${entry.file}`);
    }
    if (entry.imports) {
      for (const imp of entry.imports) {
        visit(imp);
      }
    }
  };

  visit(entryKey);
  return files;
}

function findAssetPath(assets: string[] | undefined, prefix: string): string | null {
  if (!assets) return null;
  const match = assets.find((asset) => {
    const base = path.posix.basename(asset);
    return base.startsWith(prefix);
  });
  return match ? `/${match}` : null;
}

function buildLcpImagePreloads(
  manifest: Record<string, ManifestEntry> | null,
  url: string
): string[] {
  if (!manifest) return [];
  const entry = manifest[getRouteEntryKey(url)];
  const assets = entry?.assets;
  if (!assets || assets.length === 0) return [];

  if (url === '/') {
    const mobile480 = findAssetPath(assets, 'hero_image-4x3-480-');
    const mobile600 = findAssetPath(assets, 'hero_image-4x3-600-');
    const mobile768 = findAssetPath(assets, 'hero_image-4x3-768-');
    const desktop960 = findAssetPath(assets, 'hero_image-16x10-960-');
    const desktop1200 = findAssetPath(assets, 'hero_image-16x10-1200-');
    const links: string[] = [];

    if (mobile480 && mobile600 && mobile768) {
      links.push(
        `<link rel="preload" as="image" media="(max-width: 767px)" imagesrcset="${mobile480} 480w, ${mobile600} 600w, ${mobile768} 768w" imagesizes="92vw" fetchpriority="high">`
      );
    }
    if (desktop960 && desktop1200) {
      links.push(
        `<link rel="preload" as="image" media="(min-width: 768px)" imagesrcset="${desktop960} 960w, ${desktop1200} 1200w" imagesizes="(max-width: 1280px) 92vw, 1152px" fetchpriority="high">`
      );
    }
    return links;
  }

  if (url === '/hospital-management-software') {
    const hms480 = findAssetPath(assets, 'hms_hero_4x3_480-');
    const hms768 = findAssetPath(assets, 'hms_hero_4x3_768-');
    const hms900 = findAssetPath(assets, 'hms_hero_4x3_900-');
    if (hms480 && hms768 && hms900) {
      return [
        `<link rel="preload" as="image" imagesrcset="${hms480} 480w, ${hms768} 768w, ${hms900} 900w" imagesizes="(max-width: 1023px) 92vw, 600px" fetchpriority="high">`,
      ];
    }
  }

  if (url === '/clinical-management-software') {
    const cms480 = findAssetPath(assets, 'cms_hero_4x3_480-');
    const cms768 = findAssetPath(assets, 'cms_hero_4x3_768-');
    const cms1024 = findAssetPath(assets, 'cms_hero_4x3_1024-');
    if (cms480 && cms768 && cms1024) {
      return [
        `<link rel="preload" as="image" imagesrcset="${cms480} 480w, ${cms768} 768w, ${cms1024} 1024w" imagesizes="(max-width: 1023px) 92vw, 600px" fetchpriority="high">`,
      ];
    }
  }

  if (url === '/lab-management-software') {
    const lab480 = findAssetPath(assets, 'lab_hero_4x3_480-');
    const lab768 = findAssetPath(assets, 'lab_hero_4x3_768-');
    const lab1024 = findAssetPath(assets, 'lab_hero_4x3_1024-');
    if (lab480 && lab768 && lab1024) {
      return [
        `<link rel="preload" as="image" imagesrcset="${lab480} 480w, ${lab768} 768w, ${lab1024} 1024w" imagesizes="(max-width: 1023px) 92vw, 600px" fetchpriority="high">`,
      ];
    }
  }

  return [];
}

function injectRoutePreloads(
  html: string,
  manifest: Record<string, ManifestEntry> | null,
  url: string
): string {
  if (!manifest) return html;

  let nextHtml = html;

  // Inject Hero LCP image preloads right after viewport meta (before inline CSS)
  const lcpPreloads = buildLcpImagePreloads(manifest, url);
  if (lcpPreloads.length > 0) {
    // Remove React's secondary navbar logo preload so the Hero LCP image holds top image priority
    nextHtml = nextHtml.replace(
      /<link\b[^>]*rel=["']preload["'][^>]*as=["']image["'][^>]*href=["']\/assets\/logo-[^"']+["'][^>]*\/?>/gi,
      ''
    );
    nextHtml = nextHtml.replace(
      /(<meta\s+name=["']viewport["'][^>]*>)/i,
      (_m, viewportTag) => `${viewportTag}\n    ${lcpPreloads.join('\n    ')}`
    );
  }

  // Extract Vite's entry module script & head modulepreloads so JS does not compete with LCP or block the critical path
  let entryScriptSrc: string | null = null;
  const extractedPreloads: string[] = [];

  nextHtml = nextHtml.replace(
    /\s*<script\b[^>]*type=["']module["'][^>]*src=["']([^"']+)["'][^>]*><\/script>/gi,
    (_fullMatch, src: string) => {
      if (!entryScriptSrc) {
        entryScriptSrc = src;
      }
      return '';
    }
  );

  nextHtml = nextHtml.replace(
    /\s*<link\b[^>]*rel=["']modulepreload["'][^>]*href=["']([^"']+)["'][^>]*\/?>/gi,
    (_fullMatch, href: string) => {
      extractedPreloads.push(href);
      return '';
    }
  );

  const entryKey = getRouteEntryKey(url);
  const routePreloads = collectPreloadFiles(manifest, entryKey);
  const allPreloads = Array.from(new Set([...extractedPreloads, ...routePreloads])).filter(
    (href) => href !== entryScriptSrc
  );

  if (!entryScriptSrc) {
    return nextHtml;
  }

  const loaderScript = `<script>(function(){var b=false,p=${JSON.stringify(allPreloads)},e=${JSON.stringify(entryScriptSrc)},evts=['pointerdown','keydown','touchstart','scroll','mousemove','focusin'];function boot(){if(b)return;b=true;for(var j=0;j<evts.length;j++){window.removeEventListener(evts[j],boot);}for(var i=0;i<p.length;i++){var l=document.createElement('link');l.rel='modulepreload';l.crossOrigin='';l.href=p[i];document.head.appendChild(l);}var s=document.createElement('script');s.type='module';s.crossOrigin='';s.src=e;document.head.appendChild(s);}document.addEventListener('click',function(ev){var t=ev.target&&ev.target.closest;if(!t||window.__hmHydrated)return;if(t.call(ev.target,'#nav-btn-mobile-toggle')){window.__hmPendingMobileMenu=true;boot();}else if(t.call(ev.target,'#nav-link-modules-trigger')){window.__hmPendingModulesMenu=true;boot();}},true);for(var k=0;k<evts.length;k++){window.addEventListener(evts[k],boot,{passive:true,once:true});}function scheduleBoot(){window.setTimeout(boot,7500);}if(document.readyState==='complete'){scheduleBoot();}else{window.addEventListener('load',scheduleBoot,{once:true});}})();</script>`;

  return nextHtml.replace('</body>', () => `${loaderScript}</body>`);
}

async function prerender() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const templatePath = path.resolve(distDir, 'index.html');
  const ssrTemplatePath = path.resolve(distDir, '.ssr-template.html');
  const manifestPath = path.resolve(distDir, '.vite/manifest.json');
  const rootPlaceholder = '<div id="root"></div>';

  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html does not exist. Run vite build first.');
    process.exit(1);
  }

  let template = fs.readFileSync(templatePath, 'utf-8');
  if (template.includes(rootPlaceholder)) {
    fs.writeFileSync(ssrTemplatePath, template, 'utf-8');
  } else if (fs.existsSync(ssrTemplatePath)) {
    template = fs.readFileSync(ssrTemplatePath, 'utf-8');
  }

  if (!template.includes(rootPlaceholder)) {
    console.error('Clean HTML shell with <div id="root"></div> not found for prerendering.');
    process.exit(1);
  }

  const manifest: Record<string, ManifestEntry> | null = fs.existsSync(manifestPath)
    ? JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))
    : null;

  const serverBundlePath = path.resolve(distDir, 'server/entry-server.js');
  const { render, applyRouteMetadata } = await import(serverBundlePath);

  // Collect all routes to prerender
  const routes = [
    '/',
    '/contact',
    '/insights',
    '/blog',
    '/hospital-management-software',
    '/clinical-management-software',
    '/lab-management-software',
  ];

  // Add all blog slugs
  const allBlogs = [featuredBlog, ...blogs];
  for (const post of allBlogs) {
    if (post && post.slug) {
      routes.push(`/insights/${post.slug}`);
      routes.push(`/blog/${post.slug}`);
    }
  }

  console.log(`Prerendering ${routes.length} routes...`);

  for (const url of routes) {
    try {
      const appHtml = render(url);
      let html = template.replace(
        rootPlaceholder,
        () => `<div id="root">${appHtml}</div>`
      );
      if (applyRouteMetadata) {
        html = applyRouteMetadata(html, url);
      }
      html = injectRoutePreloads(html, manifest, url);

      let targetPath: string;
      if (url === '/') {
        targetPath = path.resolve(distDir, 'index.html');
      } else {
        const routeDir = path.resolve(distDir, url.replace(/^\//, ''));
        fs.mkdirSync(routeDir, { recursive: true });
        targetPath = path.resolve(routeDir, 'index.html');
      }

      fs.writeFileSync(targetPath, html, 'utf-8');
      console.log(`  ✓ Prerendered ${url} -> ${path.relative(process.cwd(), targetPath)}`);
    } catch (err) {
      console.error(`  ✗ Error prerendering ${url}:`, err);
    }
  }

  // Prerender custom 404 page
  try {
    const notFoundAppHtml = render('/404');
    let notFoundHtml = template.replace(
      rootPlaceholder,
      () => `<div id="root">${notFoundAppHtml}</div>`
    );
    if (applyRouteMetadata) {
      notFoundHtml = applyRouteMetadata(notFoundHtml, '/404');
    }
    notFoundHtml = injectRoutePreloads(notFoundHtml, manifest, '/404');
    const notFoundPath = path.resolve(distDir, '404.html');
    fs.writeFileSync(notFoundPath, notFoundHtml, 'utf-8');
    console.log(`  ✓ Prerendered /404 -> ${path.relative(process.cwd(), notFoundPath)}`);
  } catch (err) {
    console.error('  ✗ Error prerendering /404:', err);
  }

  console.log('Prerendering complete!');
}

prerender();
