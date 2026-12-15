import { resolve } from 'node:path';

import { federation } from '@module-federation/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'lib',
    rollupOptions: { input: [
      resolve('src/index.ts'),
    ] },
    emptyOutDir: true,
    target: 'esnext',
  },
  preview: { host: '127.0.0.1', port: 3457, strictPort: true, cors: { origin: 'http://www.semrush.loc:8000' } },
  plugins: [
    federation({
      name: 'intergalactic_limits_smoke',
      filename: 'index.js',
      manifest: true,
      dts: true,
      exposes: {
        './LimitsProvider': './src/index.ts',
      },
    }),
  ],
});
