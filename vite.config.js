import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: process.env.VITE_BASE || './',
  build: {
    outDir: 'build',
    rollupOptions: { input: {
      main: resolve('index.html'),
      dashboard: resolve('dashboard/index.html'),
      nutrition: resolve('nutrition/index.html')
    } }
  }
});
