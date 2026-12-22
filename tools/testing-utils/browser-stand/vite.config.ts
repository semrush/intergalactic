import { defineConfig, mergeConfig } from 'vite';

import storybookConfig from '../../../vite.config.ts';

export default mergeConfig(storybookConfig, defineConfig({
  server: { hmr: false },
  optimizeDeps: {
    entries: ['tools/testing-utils/browser-stand/index.html', 'stories/components/limits/tests/examples/**/*.tsx'],
  },
}));
