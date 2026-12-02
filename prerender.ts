import fs from 'node:fs';
import path from 'node:path';
import { blogs, featuredBlog } from './src/data/blogs';

async function prerender() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const templatePath = path.resolve(distDir, 'index.html');
  const ssrTemplatePath = path.resolve(distDir, '.ssr-template.html');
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

  const serverBundlePath = path.resolve(distDir, 'server/entry-server.js');
  const { render, applyRouteMetadata } = await import(serverBundlePath);

  // Collect all routes to prerender
  const routes = [
    '/',
    '/contact',
    '/insights',
    '/blog',
    '/hospital-management-software',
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
    const notFoundPath = path.resolve(distDir, '404.html');
    fs.writeFileSync(notFoundPath, notFoundHtml, 'utf-8');
    console.log(`  ✓ Prerendered /404 -> ${path.relative(process.cwd(), notFoundPath)}`);
  } catch (err) {
    console.error('  ✗ Error prerendering /404:', err);
  }

  console.log('Prerendering complete!');
}

prerender();
