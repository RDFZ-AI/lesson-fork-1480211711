import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  build: {
    outDir: 'build',
    target: 'esnext',
    rollupOptions: {
      input: {
        main: resolve('index.html'),
        dashboard: resolve('dashboard/index.html'),
        nutrition: resolve('nutrition/index.html')
      }
    }
  }
});
