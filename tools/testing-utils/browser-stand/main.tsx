import { I18nProvider } from '@semcore/core/lib/utils/enhances/WithI18n';
import { LimitsProvider } from '@semcore/limits';
import { LimitsMFProvider } from '@semcore/limits-mf-provider';
import light from '@semcore/theme/light';
import React from 'react';
import ReactDOM from 'react-dom';

import type { ExampleConfig } from './config.ts';

const examples = import.meta.glob<{ default: React.ComponentType<Record<string, unknown>> }>(
  '/stories/**/*.tsx',
);

for (const [name, value] of Object.entries(light)) {
  document.documentElement.style.setProperty(name, String(value));
}

async function renderExample({ examplePath, lang, props }: ExampleConfig) {
  const load = examples[`/${examplePath}`];
  if (!load) throw new Error(`Unknown Limits example: ${examplePath}`);
  document.documentElement.lang = lang;
  const { default: App } = await load();
  // Match the synchronous render used by the esbuild stand.
  // eslint-disable-next-line react/no-deprecated
  ReactDOM.render(
    <I18nProvider value={lang}>
      <LimitsProvider value={props._withLimitsProvider ? LimitsMFProvider : undefined}>
        <App {...props} />
      </LimitsProvider>
    </I18nProvider>,
    document.querySelector('#root'),
  );
}

window.renderExample = renderExample;

const params = new URLSearchParams(location.search);
const examplePath = params.get('example');
if (examplePath) {
  void renderExample({ examplePath, lang: 'en', props: { _withLimitsProvider: true } });
} else if (!params.has('playwright')) {
  const root = document.querySelector('#root')!;
  const heading = document.createElement('h1');
  heading.textContent = 'Limits examples';
  root.append(heading);
  for (const path of Object.keys(examples).sort()) {
    const link = document.createElement('a');
    link.href = `?example=${path.slice(1)}`;
    link.textContent = path.split('/examples/')[1];
    root.append(link, document.createElement('br'));
  }
}
