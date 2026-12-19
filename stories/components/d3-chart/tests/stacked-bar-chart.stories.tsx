import type { Meta, StoryObj } from '@storybook/react-vite';

import BasicUsageExample, { defaultProps as BasicUsageProps } from './examples/stacked-bar-chart/basic-usage';
import StackBarPropsExample, { defaultProps as StackBarPropsDefaultProps } from './examples/stacked-bar-chart/stack-bar-props-cases';
import { fixedContainerControl, getChartArgTypes } from './examples/stories_props_helper';

const meta: Meta = {
  title: 'Components/d3Charts/Tests/Stacked-Bar-Chart',
};

export default meta;

export const StackBarProps: StoryObj = {
  render: StackBarPropsExample,
  argTypes: {
    barColor1: {
      control: { type: 'select' },
      options: ['#3498db', 'yellow'],
    },
    barColor2: {
      control: { type: 'select' },
      options: ['#3bdb30ff', 'pink'],
    }, barColor3: {
      control: { type: 'select' },
      options: ['#db309fff', 'violet'],
    },
    barRadius: { control: { type: 'number', min: 0, max: 20, step: 1 } },
    // `hMin` of the vertical bars; HorizontalBar has no typed counterpart.
    barHMin: { control: { type: 'number', min: 0, max: 50, step: 1 }, if: { arg: 'invertAxis', truthy: false } },
    barTransparent: { control: 'boolean' },
    maxBarSize: { control: { type: 'number', min: 0, max: 100, step: 1 } },
    duration: { control: { type: 'number', min: 0, max: 2000, step: 100 } },
    invertAxis: { control: 'boolean' },
    dataSet: { control: 'select', options: ['positive', 'negative', 'edge'] },
  },
  args: StackBarPropsDefaultProps,
};

export const BasicUsage = {
  render: BasicUsageExample,
  argTypes: getChartArgTypes({
    ...fixedContainerControl,
    type: { control: 'select', options: ['stack', 'group'] },
    maxBarSize: { control: { type: 'number', min: 0, max: 100, step: 1 } },
  }),
  args: BasicUsageProps,
};
