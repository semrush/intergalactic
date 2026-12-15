import { LimitsProvider } from '@semcore/limits';
import type { Lang } from '@semcore/limits-mf-provider';
import { LimitsProvider as LP } from '@semcore/limits-mf-provider';
import { Context as I18nContext } from '@semcore/ui/core/lib/utils/enhances/WithI18n';
import type { Decorator } from '@storybook/react-vite';
import React from 'react';

export const LimitsProviderDecorator: Decorator = (Story, props) => {
  const lang = (React.useContext(I18nContext) ?? 'en') as Lang;

  return (
    <LimitsProvider value={props.args?._withLimitsProvider ? new LP(lang) : undefined}>
      <Story />
    </LimitsProvider>
  );
};
