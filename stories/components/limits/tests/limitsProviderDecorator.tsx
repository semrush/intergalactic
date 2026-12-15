import { LimitsProvider } from '@semcore/limits';
import { LimitsProvider as LP } from '@semcore/limits-mf-provider';
import type { Decorator } from '@storybook/react-vite';
import React from 'react';

export const LimitsProviderDecorator: Decorator = (Story, props) => {
  return (
    <LimitsProvider value={props.args?._withLimitsProvider ? LP : undefined}>
      <Story />
    </LimitsProvider>
  );
};
