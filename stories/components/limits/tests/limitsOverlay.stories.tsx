import { Box } from '@semcore/ui/base-components';
import { Chart } from '@semcore/ui/d3-chart';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';

import { ArgsHelper } from '../../../utils/ArgsHelper';
import AreaMockData from '../../d3-chart/__mocks__/area';
import LineMockData from '../../d3-chart/__mocks__/line';
import { actions } from '../__mocks__/actions';
import { infoCards, actionCards } from '../__mocks__/cards';
import { defaults } from '../__mocks__/defaults';
import { features } from '../__mocks__/features';
import { seamlessPurchase } from '../__mocks__/seamlessPurchase';
import { trustLine } from '../__mocks__/trustLine';
import { usage } from '../__mocks__/usage';
import { LimitsProviderDecorator } from '../limitsProviderDecorator';
import ActionCardsExample, { defaultActionCardsProps } from './examples/overlay/ActionCards';
import InfoCardsExample, { defaultInfoCardsProps } from './examples/overlay/InfoCards';
import LimitedTableExample, { limitedModeDefaultProps } from './examples/overlay/LimitedTable';
import ListExample, { defaultListProps } from './examples/overlay/List';

const dataArea = AreaMockData.Default;
const dataLine = LineMockData.Default;

const BoxOverlay = (Story: any) => (
  <Box position='relative' p={5}>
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
    <Story />
  </Box>
);

const meta: Meta = {
  title: 'Components/Limits/Tests/Overlay',
};

export default meta;

export const List: StoryObj<Parameters<typeof ListExample>[0]> = {
  args: defaultListProps,
  argTypes: ArgsHelper.typesFor([defaults, usage, trustLine, actions, features, seamlessPurchase]),
  render: ListExample,
  decorators: [BoxOverlay, LimitsProviderDecorator],
};

export const InfoCards: StoryObj<Parameters<typeof InfoCardsExample>[0]> = {
  args: defaultInfoCardsProps,
  argTypes: ArgsHelper.typesFor([defaults, actions, trustLine, infoCards, seamlessPurchase]),
  render: InfoCardsExample,
  decorators: [BoxOverlay, LimitsProviderDecorator],
};

export const ActionCards: StoryObj<Parameters<typeof ActionCardsExample>[0]> = {
  args: defaultActionCardsProps,
  argTypes: ArgsHelper.typesFor([defaults, actionCards, seamlessPurchase]),
  render: ActionCardsExample,
  decorators: [BoxOverlay, LimitsProviderDecorator],
};

export const LimitedTable: StoryObj<Parameters<typeof LimitedTableExample>[0]> = {
  render: LimitedTableExample,
  args: { ...limitedModeDefaultProps },
};
