import type { Meta, StoryObj } from '@storybook/react-vite';

import BaseColorExample from './examples/base_color';
import BasicUsageExample from './examples/basic_usage';
import GaugeExample from './examples/gauge';

const meta: Meta = {
  title: 'Components/MiniChart/Documentation',
};

export default meta;

export const BasicUsage: StoryObj = {
  render: BasicUsageExample,
};

export const BaseColor: StoryObj = {
  render: BaseColorExample,
};

export const Gauge: StoryObj = {
  render: GaugeExample,
};
