import type { Meta, StoryObj } from '@storybook/react-vite';

import { fixedContainerControl, getNoAxisChartArgTypes } from './examples/stories_props_helper';
import BasicUsageExample, { defaultProps as ShowLegendPropExampleProps } from './examples/venn-chart/basic-usage';
import onClickVennExample from './examples/venn-chart/on-click-venn';
import VennInTabLineExample from './examples/venn-chart/venn-in-tab-line';

const meta: Meta = {
  title: 'Components/d3Charts/Tests/Venn-Chart',
};

export default meta;

export const BasicUsage = {
  render: BasicUsageExample,
  argTypes: getNoAxisChartArgTypes({
    ...fixedContainerControl,
    fractionalValues: { control: 'boolean' },
    orientation: { control: { type: 'number', step: 0.1 } },
    orientationOrderName: { control: 'select', options: ['radiusDesc', 'radiusAsc'] },
    minRadius: { control: { type: 'number', min: 0 } },
  }),
  args: ShowLegendPropExampleProps,
};

export const onClickVenn: StoryObj = {
  render: onClickVennExample,
};

export const VennInTabLine: StoryObj = {
  render: VennInTabLineExample,
};
