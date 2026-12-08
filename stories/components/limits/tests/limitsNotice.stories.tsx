import type { Meta, StoryObj } from '@storybook/react-vite';

import { ArgsHelper } from '../../../utils/ArgsHelper';
import { actions } from '../__mocks__/actions';
import { locales } from '../__mocks__/defaults';
import { seamlessPurchase } from '../__mocks__/seamlessPurchase';
import { trustLine } from '../__mocks__/trustLine';
import { usage } from '../__mocks__/usage';
import LimitsDemoReportNoticeExample, { defaultProps as defaultLimitsDemoReportNoticeExampleProps } from './examples/notice/demo-report-notice';
import LimitsNoticeExample, { defaultProps as defaultLimitsNoticeExampleProps } from './examples/notice/notice';

const meta: Meta = {
  title: 'Components/Limits/Tests/Notice',
};

export default meta;

const sharedArgTypes = {
  locale: {
    control: { type: 'select' },
    options: locales,
    table: { category: 'Notice props' },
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
    ...ArgsHelper.typesFor([actions, trustLine, seamlessPurchase, usage]),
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
    ...ArgsHelper.typesFor([actions, trustLine, seamlessPurchase]),
  },
  args: defaultLimitsDemoReportNoticeExampleProps,
};
