import { defineConfig, mergeConfig } from 'vite';

import { peerDependencies } from './package.json';
import viteConfig from '../../commonVite.config';

export default mergeConfig(
  viteConfig,
  defineConfig({
    define: {
      __LIMITS_MF_PROVIDER_RANGE__: JSON.stringify(peerDependencies['@semcore/limits-mf-provider']),
    },
    build: {
      lib: {
        entry: './src/index.ts',
      },
      rollupOptions: {
        treeshake: true,
        output: [
          {
            preserveModules: true,
            assetFileNames: 'esm/[name][extname]',
            entryFileNames: 'esm/[name].mjs',
            format: 'esm',
          },
          {
            preserveModules: true,
            assetFileNames: 'cjs/[name][extname]',
            entryFileNames: 'cjs/[name].js',
            format: 'cjs',
          },
        ],
        external: ['react', 'react-dom', 'react/jsx-runtime', /@babel\/runtime\/*/, /@semcore\/*/],
      },
    },
  }),
);
