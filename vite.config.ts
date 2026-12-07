import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

function inlineBuiltCssPlugin(): Plugin {
  return {
    name: 'inline-built-css',
    enforce: 'post',
    apply(config, env) {
      return env.command === 'build' && !config.build?.ssr;
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx.bundle;
        if (!bundle) return html;

        let nextHtml = html;
        const stylesheetRegex = /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+\.css)["'][^>]*>\s*/gi;

        nextHtml = nextHtml.replace(stylesheetRegex, (fullMatch, href: string) => {
          const assetKey = href.replace(/^\//, '');
          const asset = bundle[assetKey];
          if (asset && asset.type === 'asset') {
            const cssText = typeof asset.source === 'string'
              ? asset.source
              : Buffer.from(asset.source).toString('utf-8');
            delete bundle[assetKey];
            return `<style>${cssText}</style>\n    `;
          }
          return fullMatch;
        });

        return nextHtml;
      },
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), inlineBuiltCssPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    esbuild: {
      legalComments: 'none',
    },
    build: {
      cssCodeSplit: true,
      manifest: true,
      minify: 'esbuild',
      sourcemap: false,
      rollupOptions: {
        output: {
          experimentalMinChunkSize: 4500,
          manualChunks(id) {
            const normalized = id.replace(/\\/g, '/');
            if (normalized.includes('/node_modules/')) {
              if (
                normalized.includes('/node_modules/lucide-react/') ||
                normalized.includes('/node_modules/react-icons/')
              ) {
                return 'vendor-icons';
              }
              if (
                normalized.includes('/node_modules/react/') ||
                normalized.includes('/node_modules/react-dom/') ||
                normalized.includes('/node_modules/react-router/') ||
                normalized.includes('/node_modules/react-router-dom/') ||
                normalized.includes('/node_modules/scheduler/')
              ) {
                return 'vendor-react';
              }
              if (normalized.includes('/node_modules/gsap/')) {
                return 'vendor-gsap';
              }
              return undefined;
            }
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâ€”file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
