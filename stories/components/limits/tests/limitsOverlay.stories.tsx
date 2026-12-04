import { Box } from '@semcore/ui/base-components';
import { Chart } from '@semcore/ui/d3-chart';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';

import { defaults, actions, features, cards, cardActions } from '../__mocks__/defaults';
import ActionCardsExample from './examples/overlay/ActionCards';
import { overlayExtended } from './examples/overlay/defaults';
import InfoCardsExample from './examples/overlay/InfoCards';
import ListExample from './examples/overlay/List';
import ListWithUsageExample from './examples/overlay/ListWithUsage';
import { defaults as usageDefaults } from './examples/usage/defaults';
import AreaMockData from '../../d3-chart/__mocks__/area';
import LineMockData from '../../d3-chart/__mocks__/line';

const dataArea = AreaMockData.Default;
const dataLine = LineMockData.Default;

const meta: Meta = {
  title: 'Components/Limits/Tests/Overlay',
  decorators: [
    (Story) => (
      <Box position='relative' w={700}>
        <Chart.Area
          groupKey='time'
          data={dataArea}
          plotHeight={200}
          xTicksCount={5}
          yTicksCount={4}
          aria-label='Area chart'
        />
        <br />
        <Chart.Line
          groupKey='x'
          data={dataLine}
          plotHeight={200}
          xTicksCount={5}
          yTicksCount={4}
          aria-label='Area chart'
        />
        <Box position='absolute' inset={-20}>
          <Story />
        </Box>
      </Box>
    ),
  ],
};

export default meta;

export const List: StoryObj<Parameters<typeof ListExample>[0]> = {
  args: { ...defaults, ...actions, ...features, ...overlayExtended },
  render: ListExample,
};

export const ListWithUsage: StoryObj<Parameters<typeof ListWithUsageExample>[0]> = {
  args: { ...defaults, ...actions, ...features, usage: usageDefaults, ...overlayExtended },
  render: ListWithUsageExample,
};

export const InfoCards: StoryObj<Parameters<typeof InfoCardsExample>[0]> = {
  args: { ...defaults, ...actions, ...cards, ...overlayExtended },
  render: InfoCardsExample,
};

export const ActionCards: StoryObj<Parameters<typeof ActionCardsExample>[0]> = {
  args: { ...defaults, ...actions, ...cards, ...cardActions, ...overlayExtended },
  render: ActionCardsExample,
};
