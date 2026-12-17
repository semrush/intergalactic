import semver from 'semver';
import { defineConfig, mergeConfig } from 'vite';

import { peerDependencies } from './package.json';
import viteConfig from '../../commonVite.config';

const limitsMfProviderVersions = peerDependencies['@semcore/limits-mf-provider']
  .split('||')
  .map((item) => {
    const version = semver.clean(item);

    if (!version) {
      return null;
    }

    return semver.major(version);
  })
  .filter(Boolean);

export default mergeConfig(
  viteConfig,
  defineConfig({
    define: {
      __LIMITS_MF_PROVIDER_VERSION__: JSON.stringify(limitsMfProviderVersions),
    },
    build: {
      lib: {
        entry: './src/index.ts',
      },
      rollupOptions: {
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
