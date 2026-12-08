import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        portfolio: resolve('index.html'),
        habits: resolve('ritmo/index.html'),
        tasks: resolve('enfoque/index.html'),
        catalog: resolve('mercado/index.html'),
      },
    },
  },
});
