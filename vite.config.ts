import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  // GitHub Pages uses a repository subpath; AI Studio keeps the normal root path.
  const isGitHubPages = process.env.GITHUB_PAGES === 'true';
  const pagesBase = '/bac-chimie-laborator-digital/';
  return {
    base: isGitHubPages ? pagesBase : '/',
    plugins: [
      // Keep lesson images and uploaded PDF paths valid on GitHub Pages.
      // This adjustment runs only during the GitHub Pages build.
      {
        name: 'github-pages-static-resource-paths',
        enforce: 'pre',
        apply: 'build',
        transform(code: string, id: string) {
          if (!isGitHubPages || !/\.[cm]?[jt]sx?(?:\?|$)/.test(id)) return null;
          const fixed = code.replace(
            /(['"`])\/(src\/assets\/|assets\/aistudio\/)/g,
            (_match, quote, resourcePath) => `${quote}${pagesBase}${resourcePath}`,
          );
          return fixed === code ? null : { code: fixed, map: null };
        },
      },
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
