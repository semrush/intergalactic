import type { Meta, StoryObj } from '@storybook/react-vite';

import { ArgsHelper } from '../../../utils/ArgsHelper';
import { actionsOptionalSecondary as actions } from '../__mocks__/actions';
import { defaults } from '../__mocks__/defaults';
import { seamlessPurchase } from '../__mocks__/seamlessPurchase';
import { trustLine } from '../__mocks__/trustLine';
import { usage } from '../__mocks__/usage';
import { LimitsProviderDecorator } from '../limitsProviderDecorator';
import LimitsDemoReportNoticeExample, { defaultProps as defaultLimitsDemoReportNoticeExampleProps } from './examples/notice/demo-report-notice';
import LimitsNoticeExample, { defaultProps as defaultLimitsNoticeExampleProps } from './examples/notice/notice';

// Notices have no `headingLevel`: the `defaults` group's control would do nothing.
const noHeadingLevel = { _headingLevel: { table: { disable: true } } };

const meta: Meta = {
  title: 'Components/Limits/Tests/Notice',
};

export default meta;

export const Notice: StoryObj<typeof defaultLimitsNoticeExampleProps> = {
  render: LimitsNoticeExample,
  argTypes: {
    theme: {
      control: { type: 'select' },
      options: ['default', 'accent'],
      table: { category: 'Notice props' },
    },
    closable: {
      control: { type: 'boolean' },
      table: { category: 'Notice props' },
    },
    ...ArgsHelper.typesFor([defaults, actions, trustLine, seamlessPurchase, usage]),
    ...noHeadingLevel,
  },
  args: defaultLimitsNoticeExampleProps,
  decorators: [LimitsProviderDecorator],
};

export const DemoReportNotice: StoryObj<typeof defaultLimitsDemoReportNoticeExampleProps> = {
  render: LimitsDemoReportNoticeExample,
  argTypes: {
    backLabel: {
      control: { type: 'text' },
      table: { category: 'Notice props' },
    },
    showBeforeActions: {
      control: { type: 'boolean' },
      table: { category: 'Actions' },
    },
    ...ArgsHelper.typesFor([defaults, actions, trustLine, seamlessPurchase]),
    ...noHeadingLevel,
  },
  args: defaultLimitsDemoReportNoticeExampleProps,
  decorators: [LimitsProviderDecorator],
};
