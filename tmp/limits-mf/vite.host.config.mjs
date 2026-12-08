import { defineConfig } from 'vite';

export default defineConfig({
  root: 'host',
  css: { postcss: { plugins: [] } },
  build: { outDir: '../dist/host', emptyOutDir: true, target: 'esnext' },
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
});
