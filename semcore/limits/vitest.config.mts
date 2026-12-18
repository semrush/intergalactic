import { resolve as resolvePath } from 'node:path';

import { defineConfig } from 'vitest/config';

import { peerDependencies } from './package.json';
import { vitestPlugins, vitestResolve } from '../../vitest.config.mts';

export default defineConfig({
  plugins: vitestPlugins,
  resolve: vitestResolve,
  define: {
    __LIMITS_MF_PROVIDER_RANGE__: JSON.stringify(peerDependencies['@semcore/limits-mf-provider']),
  },
  test: {
    include: [
      '__tests__/**/*.test.tsx',
    ],
    environment: 'jsdom',
    setupFiles: [resolvePath(__dirname, '../../tools/testing-utils/setupTests')],
  },
});
