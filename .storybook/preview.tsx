import { PortalProvider } from '@semcore/base-components';
import { I18nProvider } from '@semcore/core/lib/utils/enhances/WithI18n';
import type { Preview } from '@storybook/react-vite';
import React from 'react';

type PreviewDecorator = NonNullable<Preview['decorators']>[number];

type StorybookStory = Parameters<PreviewDecorator>[0];

type StorybookDecoratorParams = Parameters<PreviewDecorator>[1] & {
  globals: Record<string, unknown> & {
    theme?: 'tokens' | 'defaults';
    strictMode?: 'on' | 'off';
  };
  parameters: Record<string, unknown> & {
    layout?: string;
  };
};

const withStrictMode = (
  Story: StorybookStory,
  params: StorybookDecoratorParams,
) => {
  return params.globals.strictMode === 'on'
    ? (
        <React.StrictMode>
          <Story />
        </React.StrictMode>
      )
    : <Story />;
};

const withLayout = (
  Story: StorybookStory,
  params: StorybookDecoratorParams,
) => {
  if (params.parameters.layout === 'fullscreen') {
    return <Story />;
  }

  return (
    <div style={{ display: 'grid', gridTemplateRows: '20px auto 20px' }}>
      <div tabIndex={0} />
      <Story />
      <div tabIndex={0} />
    </div>
  );
};

const withTheme = (
  Story: StorybookStory,
  params: StorybookDecoratorParams,
) => {
  if (import.meta.hot) {
    import.meta.hot.on('css-variables-update', (data) => {
      let styleTag = document.querySelector(`[data-vite-dev-id="${data.file}"]`);
      if (!styleTag) {
        styleTag = document.createElement('style');
        styleTag.setAttribute('data-vite-dev-id', data.file);
        document.head.appendChild(styleTag);
      }

      styleTag.innerHTML = data.css;
    });
  }

  const stylesheet = 'assets/theme/light.css';
  const stylesheetHighlight = 'assets/theme/highlights-light.css';

  return (
    <>
      {params.globals.theme === 'tokens' && (
        <>
          <link rel='stylesheet' href={stylesheet} />
          <link rel='stylesheet' href={stylesheetHighlight} />
        </>
      )}
      <Story />
    </>
  );
};

const withPortalProvider = (
  Story: StorybookStory,
  params: StorybookDecoratorParams,
) => {
  const rootRef = React.useRef<HTMLDivElement>(null);

  return (
    <PortalProvider value={rootRef}>
      <div ref={rootRef}>
        <Story />
      </div>
    </PortalProvider>
  );
};

const withLocaleProvider = (
  Story: StorybookStory,
  params: StorybookDecoratorParams,
) => {
  const locale = params.globals.locale ?? 'en';

  return (
    <I18nProvider value={locale}>
      <Story />
    </I18nProvider>
  );
};

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        method: 'alphabetical',
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      config: {
        rules: [
          { id: 'color-contrast', enabled: false },
          { id: 'html-has-lang', enabled: false },
          { id: 'html-lang-valid', enabled: false },
          { id: 'meta-viewport', enabled: false },
          { id: 'video-caption', enabled: false },
          { id: 'scope-attr-valid', enabled: true },
        ],
      },
    },
  },
  globalTypes: {
    strictMode: {
      description: 'React StrictMode',
      toolbar: {
        title: 'StrictMode',
        icon: 'circle',
        items: [
          {
            value: 'off',
            title: 'StrictMode off',
          },
          {
            value: 'on',
            title: 'StrictMode on',
          },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      description: 'Theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          {
            value: 'tokens',
            icon: 'circle',
            title: 'With tokens',
          },
          {
            value: 'defaults',
            icon: 'circle',
            title: 'No tokens',
          },
        ],
        dynamicTitle: true,
      },
    },
    locale: {
      name: 'Locale',
      defaultValue: 'en',
      toolbar: {
        icon: 'globe',
        dynamicTitle: true,
        items: [
          { value: 'en', title: 'English' },
          { value: 'de', title: 'Deutsch' },
          { value: 'es', title: 'Español' },
          { value: 'fr', title: 'Français' },
          { value: 'it', title: 'Italiano' },
          { value: 'ja', title: '日本語' },
          { value: 'ko', title: '한국어' },
          { value: 'nl', title: 'Nederlands' },
          { value: 'pt', title: 'Português' },
          { value: 'tr', title: 'Türkçe' },
          { value: 'vi', title: 'Tiếng Việt' },
          { value: 'zh', title: '中文' },
          { value: 'pl', title: 'Polski' },
          { value: 'sv', title: 'Svenska' },
        ],
      },
    },
  },

  initialGlobals: {
    strictMode: 'off',
    theme: 'tokens',
  },
  decorators: [
    withStrictMode,
    withTheme,
    withLocaleProvider,
    withPortalProvider,
    withLayout,
  ],
};

export default preview;
