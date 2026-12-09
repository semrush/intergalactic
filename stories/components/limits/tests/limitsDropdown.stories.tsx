import type { Meta, StoryObj } from '@storybook/react-vite';

import { ArgsHelper } from '../../../utils/ArgsHelper';
import { actionsOptionalSecondary as actions } from '../__mocks__/actions';
import { defaults } from '../__mocks__/defaults';
import { seamlessPurchase } from '../__mocks__/seamlessPurchase';
import { trustLine } from '../__mocks__/trustLine';
import { usage } from '../__mocks__/usage';
import LimitsDropdownContentExample, { defaultProps as defaultLimitsDropdownContentExampleProps } from './examples/dropdown/dropdown-content';
import LimitsDropdownNoticeExample, { defaultProps as defaultLimitsDropdownNoticeExampleProps } from './examples/dropdown/dropdown-notice';

const meta: Meta = {
  title: 'Components/Limits/Tests/Dropdown',
};

export default meta;

// Dropdown components have no `headingLevel`: the `defaults` group's control would do nothing.
const noHeadingLevel = { _headingLevel: { table: { disable: true } } };

export const LimitsDropdownContent: StoryObj<Parameters<typeof LimitsDropdownContentExample>[0]> = {
  render: LimitsDropdownContentExample,
  argTypes: {
    ...ArgsHelper.typesFor([defaults, actions, trustLine, seamlessPurchase]),
    ...noHeadingLevel,
    usageVariant: {
      control: { type: 'select' },
      options: ['none', 'header', 'list'],
      description: 'Figma "limit indicator": header = 1, list = >1, none. The `usage` fields apply to header only',
      table: { category: 'Usage meter' },
    },
    withMeterIndicator: {
      control: { type: 'boolean' },
      description: 'Progress bar under the text of every meter in the list; the header meter always has it',
      if: { arg: 'usageVariant', eq: 'list' },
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
    ...ArgsHelper.typesFor([usage]),
    // The meter is switched by `usageVariant`, so the group toggle is hidden (on in the example's defaults).
    usage__show: { table: { disable: true } },
  },
  args: defaultLimitsDropdownContentExampleProps,
};

export const LimitsDropdownNotice: StoryObj<Parameters<typeof LimitsDropdownNoticeExample>[0]> = {
  render: LimitsDropdownNoticeExample,
  argTypes: {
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
    ...ArgsHelper.typesFor([defaults, actions, trustLine, seamlessPurchase]),
    ...noHeadingLevel,
  },
  args: defaultLimitsDropdownNoticeExampleProps,
};
