import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

// GitHub Pages serves static files only. BrowserRouter needs a real index.html
// for every route to answer direct requests with 200 instead of 404.
const ROUTES = [
  'background',
  'causes',
  'campaign',
  'prut',
  'peace',
  'aftermath',
  'map',
  'people',
  'gallery',
  'timeline',
  'quiz',
  'sources',
];

function pagesRoutes() {
  return {
    name: 'pages-routes',
    closeBundle() {
      const index = resolve(process.cwd(), 'dist/index.html');
      if (!existsSync(index)) return;
      copyFileSync(index, resolve(process.cwd(), 'dist/404.html'));
      for (const route of ROUTES) {
        const dir = resolve(process.cwd(), 'dist', route);
        mkdirSync(dir, { recursive: true });
        copyFileSync(index, resolve(dir, 'index.html'));
      }
    },
  };
}

export default defineConfig({
  base: '/prut-campaign/',
  plugins: [react(), tailwindcss(), pagesRoutes()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 2048,
  },
});
