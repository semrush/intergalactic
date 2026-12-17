import { resolve as resolvePath } from 'node:path';

import { defineConfig } from 'vitest/config';

import { limitsMfProviderVersions } from './vite.config';
import { vitestPlugins, vitestResolve } from '../../vitest.config.mts';

export default defineConfig({
  plugins: vitestPlugins,
  resolve: vitestResolve,
  define: {
    __LIMITS_MF_PROVIDER_VERSION__: JSON.stringify(limitsMfProviderVersions),
  },
  test: {
    include: [
      '__tests__/**/*.test.tsx',
    ],
    environment: 'jsdom',
    setupFiles: [resolvePath(__dirname, '../../tools/testing-utils/setupTests')],
  },
});
