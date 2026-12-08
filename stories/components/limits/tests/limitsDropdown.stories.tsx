import * as sea from 'node:sea';

import type { Meta, StoryObj } from '@storybook/react-vite';

import { ArgsHelper } from '../../../utils/ArgsHelper';
import { actions } from '../__mocks__/actions';
import { locales } from '../__mocks__/defaults';
import { seamlessPurchase } from '../__mocks__/seamlessPurchase';
import { trustLine } from '../__mocks__/trustLine';
import { usage } from '../__mocks__/usage';
import LimitsDropdownContentExample, { defaultProps as defaultLimitsDropdownContentExampleProps } from './examples/dropdown/dropdown-content';
import LimitsDropdownNoticeExample, { defaultProps as defaultLimitsDropdownNoticeExampleProps } from './examples/dropdown/dropdown-notice';

const meta: Meta = {
  title: 'Components/Limits/Tests/Dropdown',
};

export default meta;

export const LimitsDropdownContent: StoryObj<Parameters<typeof LimitsDropdownContentExample>[0]> = {
  render: LimitsDropdownContentExample,
  argTypes: {
    locale: {
      control: { type: 'select' },
      options: locales,
    },
    ...ArgsHelper.typesFor([actions, trustLine, seamlessPurchase, usage]),
  },
  args: defaultLimitsDropdownContentExampleProps,
};

export const LimitsDropdownNotice: StoryObj<Parameters<typeof LimitsDropdownNoticeExample>[0]> = {
  render: LimitsDropdownNoticeExample,
  argTypes: {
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
    ...ArgsHelper.typesFor([actions, trustLine, seamlessPurchase, usage]),
  },
  args: defaultLimitsDropdownNoticeExampleProps,
};
