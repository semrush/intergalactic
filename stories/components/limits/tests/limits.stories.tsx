import type { Meta, StoryObj } from '@storybook/react-vite';

import LimitsDemoReportNoticeExample, { defaultProps as defaultLimitsDemoReportNoticeExampleProps } from './examples/demo-report-notice';
import LimitsDropdownContentExample, { defaultProps as defaultLimitsDropdownContentExampleProps } from './examples/dropdown-content';
import LimitsDropdownNoticeExample, { defaultProps as defaultLimitsDropdownNoticeExampleProps } from './examples/dropdown-notice';
import LimitsNoticeExample, { defaultProps as defaultLimitsNoticeExampleProps } from './examples/notice';
import SeamlessPurchaseNoticeExample, { defaultProps as defaultSeamlessPurchaseNoticeExampleProps } from './examples/seamless-purchase-notice';
import SeamlessPurchaseResultModalExample, { defaultProps as defaultSeamlessPurchaseResultModalExampleProps } from './examples/seamless-purchase-result-modal';

const meta: Meta = {
  title: 'Components/Limits/Tests',
};

export default meta;

const locales = ['en', 'de', 'es', 'fr', 'it', 'ja', 'ko', 'nl', 'pt', 'sv', 'tr', 'vi', 'zh', 'pl', 'ru'];

const sharedArgTypes = {
  title: {
    control: { type: 'text' },
    table: { category: 'Notice props' },
  },
  text: {
    control: { type: 'text' },
    table: { category: 'Notice props' },
  },
  locale: {
    control: { type: 'select' },
    options: locales,
    table: { category: 'Notice props' },
  },
  spnState: {
    control: { type: 'select' },
    options: ['none', 'default', 'processing'],
    description: 'none: the seamless purchase message is not rendered',
    table: { category: 'Seamless Purchase Notice props' },
  },
  spnName: {
    control: { type: 'text' },
    if: { arg: 'spnState', eq: 'default' },
    table: { category: 'Seamless Purchase Notice props' },
  },
  spnPrice: {
    control: { type: 'text' },
    if: { arg: 'spnState', eq: 'default' },
    table: { category: 'Seamless Purchase Notice props' },
  },
  spnHideDescriptionTooltip: {
    control: { type: 'boolean' },
    if: { arg: 'spnState', eq: 'default' },
    table: { category: 'Seamless Purchase Notice props' },
  },
  spnProcessingDescription: {
    control: { type: 'text' },
    if: { arg: 'spnState', eq: 'processing' },
    table: { category: 'Seamless Purchase Notice props' },
  },
  secondaryCta: {
    control: { type: 'select' },
    options: ['none', 'link', 'button'],
    table: { category: 'Actions' },
  },
  showTrustLine: {
    control: { type: 'boolean' },
    table: { category: 'Actions' },
  },
  trustLineDescription: {
    control: { type: 'text' },
    if: { arg: 'showTrustLine' },
    table: { category: 'Actions' },
  },
  w: {
    control: { type: 'number' },
    description: 'Container width',
    table: { category: 'Layout' },
  },
} as const;

export const Notice: StoryObj<typeof defaultLimitsNoticeExampleProps> = {
  render: LimitsNoticeExample,
  argTypes: {
    ...sharedArgTypes,
    theme: {
      control: { type: 'select' },
      options: ['default', 'accent'],
      table: { category: 'Notice props' },
    },
    closable: {
      control: { type: 'boolean' },
      table: { category: 'Notice props' },
    },
    showUsage: {
      control: { type: 'boolean' },
      table: { category: 'Usage meter' },
    },
    usageMin: {
      control: { type: 'number' },
      if: { arg: 'showUsage' },
      table: { category: 'Usage meter' },
    },
    usageMax: {
      control: { type: 'number' },
      if: { arg: 'showUsage' },
      table: { category: 'Usage meter' },
    },
    usageValue: {
      control: { type: 'number' },
      if: { arg: 'showUsage' },
      table: { category: 'Usage meter' },
    },
    usageFeature: {
      control: { type: 'text' },
      if: { arg: 'showUsage' },
      table: { category: 'Usage meter' },
    },
    usageState: {
      control: { type: 'select' },
      options: ['normal', 'warning'],
      if: { arg: 'showUsage' },
      table: { category: 'Usage meter' },
    },
    usageTheme: {
      control: { type: 'select' },
      options: ['default', 'invert'],
      if: { arg: 'showUsage' },
      table: { category: 'Usage meter' },
    },
    usageLocale: {
      control: { type: 'select' },
      options: locales,
      if: { arg: 'showUsage' },
      table: { category: 'Usage meter' },
    },
  },
  args: defaultLimitsNoticeExampleProps,
};

export const DemoReportNotice: StoryObj<typeof defaultLimitsDemoReportNoticeExampleProps> = {
  render: LimitsDemoReportNoticeExample,
  argTypes: {
    ...sharedArgTypes,
    backLabel: {
      control: { type: 'text' },
      table: { category: 'Notice props' },
    },
    showBeforeActions: {
      control: { type: 'boolean' },
      table: { category: 'Actions' },
    },
  },
  args: defaultLimitsDemoReportNoticeExampleProps,
};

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
};

export const LimitsDropdownContent: StoryObj<typeof defaultLimitsDropdownContentExampleProps> = {
  render: LimitsDropdownContentExample,
  argTypes: {
    title: {
      control: { type: 'text' },
    },
    text: {
      control: { type: 'text' },
    },
    locale: {
      control: { type: 'select' },
      options: locales,
    },
    secondaryCta: {
      control: { type: 'select' },
      options: ['none', 'link', 'button'],
      table: { category: 'Actions' },
    },
    showTrustLine: {
      control: { type: 'boolean' },
      table: { category: 'Actions' },
    },
    trustLineDescription: {
      control: { type: 'text' },
      if: { arg: 'showTrustLine' },
      table: { category: 'Actions' },
    },
    usageVariant: {
      control: { type: 'select' },
      options: ['none', 'header', 'list'],
      description: 'Figma "limit indicator": header = 1, list = >1, none',
      table: { category: 'Usage meter' },
    },
    withMeterIndicator: {
      control: { type: 'boolean' },
      if: { arg: 'usageVariant', neq: 'none' },
      table: { category: 'Usage meter' },
    },
    usageFeature: {
      control: { type: 'text' },
      if: { arg: 'usageVariant', eq: 'header' },
      table: { category: 'Usage meter' },
    },
    usageValue: {
      control: { type: 'number' },
      if: { arg: 'usageVariant', eq: 'header' },
      table: { category: 'Usage meter' },
    },
    usageMax: {
      control: { type: 'number' },
      if: { arg: 'usageVariant', eq: 'header' },
      table: { category: 'Usage meter' },
    },
    usageState: {
      control: { type: 'select' },
      options: ['normal', 'warning'],
      if: { arg: 'usageVariant', eq: 'header' },
      table: { category: 'Usage meter' },
    },
    usageListCount: {
      control: { type: 'range', min: 1, max: 4, step: 1 },
      if: { arg: 'usageVariant', eq: 'list' },
      table: { category: 'Usage meter' },
    },
    defaultVisible: {
      control: { type: 'boolean' },
      description: 'Open the dropdown on load',
      table: { category: 'Layout' },
    },
    w: {
      control: { type: 'number' },
      description: 'Popper width (340 in Figma)',
      table: { category: 'Layout' },
    },
  },
  args: defaultLimitsDropdownContentExampleProps,
};

export const LimitsDropdownNotice: StoryObj<typeof defaultLimitsDropdownNoticeExampleProps> = {
  render: LimitsDropdownNoticeExample,
  argTypes: {
    title: {
      control: { type: 'text' },
    },
    text: {
      control: { type: 'text' },
    },
    locale: {
      control: { type: 'select' },
      options: locales,
    },
    container: {
      control: { type: 'select' },
      options: ['dropdown-menu', 'select'],
      table: { category: 'Layout' },
    },
    itemsCount: {
      control: { type: 'range', min: 1, max: 12, step: 1 },
      description: 'More than 7 items makes the list scroll',
      table: { category: 'Layout' },
    },
    secondaryCta: {
      control: { type: 'select' },
      options: ['none', 'link', 'button'],
    },
    showTrustLine: {
      control: { type: 'boolean' },
    },
    trustLineDescription: {
      control: { type: 'text' },
      if: { arg: 'showTrustLine' },
    },
  },
  args: defaultLimitsDropdownNoticeExampleProps,
};
