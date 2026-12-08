import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadSemcoreSources } from '../../tools/esbuild-plugin-semcore/src/index.ts';
import { federation } from '@module-federation/vite';
import { defineConfig } from 'vite';

const workspace = fileURLToPath(new URL('../../', import.meta.url));

const limitsSource = resolve(workspace, 'semcore/limits/src');
const limitsEntry = resolve(limitsSource, 'index.ts');
const remoteDirectory = resolve('remote') + '/';

export default defineConfig({
  base: 'http://127.0.0.1:3456/',
  resolve: {
    alias: {
      '@semcore/limits': limitsEntry,
    },
    dedupe: ['react', 'react-dom'],
  },
  build: {
    outDir: 'dist/remote',
    rollupOptions: { input: resolve('remote/LimitsNotice.jsx') },
    emptyOutDir: true,
    target: 'esnext',
  },
  preview: { host: '127.0.0.1', port: 3456, strictPort: true, cors: { origin: 'http://127.0.0.1:4173' } },
  plugins: [
    {
      name: 'local-limits-source',
      enforce: 'pre',
      resolveId(id, importer) {
        if (!id.startsWith('@semcore/') || !importer?.startsWith(remoteDirectory)) return;
        // Use the workspace package links and let Vite resolve their public exports.
        return this.resolve(id, limitsEntry, { skipSelf: true });
      },
      async load(id) {
        if (!id.startsWith(limitsSource + '/')) return;
        const { code } = await loadSemcoreSources(id, true);
        return code;
      },
    },
    federation({
      name: 'intergalactic_limits_smoke',
      filename: 'remoteEntry.js',
      manifest: true,
      dts: false,
      exposes: {
        './LimitsModal': './remote/LimitsModal.jsx',
        './LimitsNotice': './remote/LimitsNotice.jsx',
      },
    }),
  ],
});
