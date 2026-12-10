import type { Meta, StoryObj } from '@storybook/react-vite';

import BasicUsageExample from './examples/venn-chart/basic-usage';
import LegendAndPatternFillExample from './examples/venn-chart/legend-and-pattern-fill';
import SettingOrientationExample from './examples/venn-chart/setting-orientation';

const meta: Meta = {
  title: 'Components/d3Charts/Documentation/Venn-Chart',
};

export default meta;

export const BasicUsage: StoryObj = {
  render: BasicUsageExample,
};

export const LegendAndPatternFill: StoryObj = {
  render: LegendAndPatternFillExample,
};

export const SettingOrientation: StoryObj = {
  render: SettingOrientationExample,
};
