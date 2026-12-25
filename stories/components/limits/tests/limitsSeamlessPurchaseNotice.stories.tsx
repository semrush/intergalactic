import type { Meta, StoryObj } from '@storybook/react-vite';

import { LimitsProviderDecorator } from '../limitsProviderDecorator';
import SeamlessPurchaseNoticeExample, { defaultProps as defaultSeamlessPurchaseNoticeExampleProps } from './examples/seamless-purchase-notice/seamless-purchase-notice';
import SeamlessPurchaseResultModalExample, { defaultProps as defaultSeamlessPurchaseResultModalExampleProps } from './examples/seamless-purchase-notice/seamless-purchase-result-modal';

const meta: Meta = {
  title: 'Components/Limits/Tests/Seamless Purchase Notice',
};

export default meta;

export const SeamlessPurchaseNotice: StoryObj<typeof defaultSeamlessPurchaseNoticeExampleProps> = {
  render: SeamlessPurchaseNoticeExample,
  argTypes: {
    state: {
      control: { type: 'select' },
      options: ['default', 'processing'],
    },
    name: {
      control: { type: 'text' },
      if: { arg: 'state', eq: 'default' },
    },
    price: {
      control: { type: 'text' },
      if: { arg: 'state', eq: 'default' },
    },
    hideDescriptionTooltip: {
      control: { type: 'boolean' },
      if: { arg: 'state', eq: 'default' },
    },
    processingDescription: {
      control: { type: 'text' },
      if: { arg: 'state', eq: 'processing' },
    },
    w: {
      control: { type: 'number' },
      description: 'Container width',
      table: { category: 'Layout' },
    },
  },
  args: defaultSeamlessPurchaseNoticeExampleProps,
  decorators: [LimitsProviderDecorator],
};

export const SeamlessPurchaseResultModal: StoryObj<typeof defaultSeamlessPurchaseResultModalExampleProps> = {
  render: SeamlessPurchaseResultModalExample,
  argTypes: {
    state: {
      control: { type: 'select' },
      options: ['success', 'error'],
    },
    title: {
      control: { type: 'text' },
      if: { arg: 'state', eq: 'success' },
    },
    description: {
      control: { type: 'text' },
      if: { arg: 'state', eq: 'success' },
    },
    supportLink: {
      control: { type: 'text' },
      description: 'Leave empty to use the default support page',
      if: { arg: 'state', eq: 'error' },
    },
    visible: {
      control: { type: 'boolean' },
      description: 'Initial visibility; the "Open modal" button reopens the modal',
    },
  },
  args: defaultSeamlessPurchaseResultModalExampleProps,
  decorators: [LimitsProviderDecorator],
};
