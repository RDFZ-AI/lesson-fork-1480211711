import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { cp } from 'node:fs/promises';

const configuredBase = process.env.NEXT_PUBLIC_BASE_PATH || process.env.VITE_BASE_PATH || '/';
const base = configuredBase.replace(/\/+$/, '') + '/';

export default defineConfig({
  base,
  publicDir: false,
  plugins: [{
    name: 'copy-lesson-resources',
    async closeBundle() {
      for (const directory of ['assets', 'data', 'nutrition']) {
        await cp(resolve(import.meta.dirname, 'web', directory), resolve(import.meta.dirname, 'dist', directory), { recursive: true });
      }
    }
  }],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        dashboard: resolve(import.meta.dirname, 'dashboard/index.html'),
        nutrition: resolve(import.meta.dirname, 'nutrition/index.html')
      }
    }
  }
});
