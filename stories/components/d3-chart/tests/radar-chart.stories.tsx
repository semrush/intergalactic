import type { Meta } from '@storybook/react-vite';

import BasicUsageExample, { defaultProps as BasicUsageProps } from './examples/radar-chart/basic-usage';
import { fixedContainerControl, getNoAxisChartArgTypes } from './examples/stories_props_helper';
const meta: Meta = {
  title: 'Components/d3Charts/Tests/Radar-Chart',
};
export default meta;
export const BasicUsage = {
  render: BasicUsageExample,
  argTypes: getNoAxisChartArgTypes(fixedContainerControl),
  args: BasicUsageProps,
};
