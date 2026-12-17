import SpinContainer from '@semcore/ui/spin-container';
import type { Meta, StoryObj } from '@storybook/react-vite';

import AllSizesExample from './examples/all-sizes';
import ZeroDurationExample, { defaultZeroDurationProps } from './examples/zero-duration';

const meta: Meta<typeof SpinContainer> = {
  title: 'Components/SpinContainer/Advanced',
  component: SpinContainer,
};

export default meta;

type Story = StoryObj<typeof SpinContainer>;

export const AllSizes: Story = {
  name: 'All Sizes',
  render: AllSizesExample,
};

export const ZeroDuration: StoryObj<typeof defaultZeroDurationProps> = {
  name: 'Zero duration',
  render: ZeroDurationExample,
  argTypes: {
    duration: {
      control: { type: 'number', min: 0 },
      description: 'Fade in/out duration of the overlay, ms',
    },
  },
  args: defaultZeroDurationProps,
};
