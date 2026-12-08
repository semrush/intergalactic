import { Box } from '@semcore/ui/base-components';
import { Chart } from '@semcore/ui/d3-chart';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';

import { ArgsHelper } from '../../../utils/ArgsHelper';
import AreaMockData from '../../d3-chart/__mocks__/area';
import LineMockData from '../../d3-chart/__mocks__/line';
import { actions } from '../__mocks__/actions';
import { infoCards, actionCards } from '../__mocks__/cards';
import { features } from '../__mocks__/features';
import { seamlessPurchase } from '../__mocks__/seamlessPurchase';
import { trustLine } from '../__mocks__/trustLine';
import { usage } from '../__mocks__/usage';
import ActionCardsExample from './examples/overlay/ActionCards';
import { defaults } from './examples/overlay/defaults';
import InfoCardsExample from './examples/overlay/InfoCards';
import LimitedTableExample, { limitedModeDefaultProps } from './examples/overlay/LimitedTable';
import ListExample from './examples/overlay/List';

const dataArea = AreaMockData.Default;
const dataLine = LineMockData.Default;

const BoxOverlay = (Story: any) => (
  <Box position='relative' w='100%'>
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
    <Box position='absolute' inset='-20px'>
      <Story />
    </Box>
  </Box>
);

const meta: Meta = {
  title: 'Components/Limits/Tests/Overlay',
};

export default meta;

export const List: StoryObj<Parameters<typeof ListExample>[0]> = {
  args: { ...defaults, ...ArgsHelper.argsFor([actions, features, usage, trustLine, seamlessPurchase]) },
  argTypes: ArgsHelper.typesFor([usage, trustLine, actions, features, seamlessPurchase]),
  render: ListExample,
  decorators: [BoxOverlay],
};

export const InfoCards: StoryObj<Parameters<typeof InfoCardsExample>[0]> = {
  args: { ...defaults, ...ArgsHelper.argsFor([infoCards, actions, trustLine, seamlessPurchase]) },
  argTypes: ArgsHelper.typesFor([actions, trustLine, infoCards, seamlessPurchase]),
  render: InfoCardsExample,
  decorators: [BoxOverlay],
};

export const ActionCards: StoryObj<Parameters<typeof ActionCardsExample>[0]> = {
  args: { ...defaults, ...ArgsHelper.argsFor([actionCards, seamlessPurchase]) },
  argTypes: ArgsHelper.typesFor([actionCards, seamlessPurchase]),
  render: ActionCardsExample,
  decorators: [BoxOverlay],
};

export const LimitedTable: StoryObj<Parameters<typeof LimitedTableExample>[0]> = {
  render: LimitedTableExample,
  args: { ...limitedModeDefaultProps },
};
