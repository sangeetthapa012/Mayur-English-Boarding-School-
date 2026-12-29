import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {transform} from 'esbuild';

/**
 * Pure HTML5 / CSS3 / Vanilla JS static site Vite config.
 * Serves root static files directly in dev and copies assets, 404.html,
 * favicon.svg, robots.txt, and sitemap.xml intact into dist/ (minifying
 * copied JS bundles at build time) so the site works cleanly on Vercel,
 * Vite preview, GitHub Pages, and Cloudflare Pages.
 */
function copyStaticSiteFiles() {
  return {
    name: 'copy-static-site-files',
    apply: 'build' as const,
    async closeBundle(error?: Error): Promise<void> {
      if (error) return;
      const rootDir = path.resolve(import.meta.dirname);
      const distDir = path.resolve(rootDir, 'dist');

      const assetsSrc = path.resolve(rootDir, 'assets');
      const assetsDest = path.resolve(distDir, 'assets');
      if (fs.existsSync(assetsSrc)) {
        fs.cpSync(assetsSrc, assetsDest, {
          recursive: true,
          force: true,
          filter: (srcPath) => path.basename(srcPath) !== 'hero-campus.jpg',
        });
      }

      // Minify copied classic JS files inside dist/assets/js/ without modifying readable source files
      const distJsDir = path.resolve(assetsDest, 'js');
      if (fs.existsSync(distJsDir)) {
        const jsFiles = fs.readdirSync(distJsDir).filter((f) => f.endsWith('.js'));
        for (const file of jsFiles) {
          const fullPath = path.resolve(distJsDir, file);
          const source = fs.readFileSync(fullPath, 'utf8');
          const result = await transform(source, {
            loader: 'js',
            minify: true,
            target: 'es2018',
          });
          fs.writeFileSync(fullPath, result.code, 'utf8');
        }
      }

      const filesToCopy = ['404.html', 'favicon.svg', 'robots.txt', 'sitemap.xml'];
      for (const file of filesToCopy) {
        const src = path.resolve(rootDir, file);
        const dest = path.resolve(distDir, file);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, dest);
        }
      }
    },
  };
}

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [copyStaticSiteFiles()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, 'index.html'),
      },
    },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
