import { dirname, resolve } from 'node:path';

import type { MessageFormatElement } from '@formatjs/icu-messageformat-parser';
import { parse } from '@formatjs/icu-messageformat-parser';
import { federation } from '@module-federation/vite';
import { defineConfig, type Plugin } from 'vite';

import { version as packageVersion } from './package.json';

function compileTranslations(): Plugin {
  const translationsDir = resolve('src/translations');

  return {
    name: 'limits-compile-translations',
    enforce: 'pre',
    async transform(code, id) {
      if (dirname(id) !== translationsDir || !id.endsWith('.json')) return;

      const messages: Record<string, string> = JSON.parse(code);
      const compiled: [string, MessageFormatElement[]][] = [];

      Object.entries(messages).forEach(([key, message]) => {
        try {
          compiled.push([key, parse(message)]);
        } catch (error) {
          this.error(`Invalid ICU message "${key}" in ${id}: ${error}`);
        }
      });

      return JSON.stringify(Object.fromEntries(compiled));
    },
  };
}

export default defineConfig({
  define: {
    __LIMITS_MF_PROVIDER_VERSION__: JSON.stringify(Number(packageVersion.split('.')[0])),
  },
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
    compileTranslations(),
    federation({
      name: 'intergalactic_limits_smoke',
      filename: 'remoteEntry.js',
      manifest: true,
      dts: true,
      exposes: {
        './LimitsProvider': './src/index.ts',
      },
    }),
  ],
});
