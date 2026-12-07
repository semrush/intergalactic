import { Box } from '@semcore/ui/base-components';
import { Chart } from '@semcore/ui/d3-chart';
import type { ArgTypes, Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';

import { ArgsHelper } from '../../../utils/ArgsHelper';
import { actions } from '../__mocks__/actions';
import { cards } from '../__mocks__/cards';
import { features } from '../__mocks__/features';
import { trustLine } from '../__mocks__/trustLine';
import { usage } from '../__mocks__/usage';
import ActionCardsExample from './examples/overlay/ActionCards';
import { defaults, cardActions, cardsOptions, layoutOptions } from './examples/overlay/defaults';
import InfoCardsExample from './examples/overlay/InfoCards';
import LimitedTableExample, { limitedModeDefaultProps } from './examples/overlay/LimitedTable';
import ListExample from './examples/overlay/List';
import AreaMockData from '../../d3-chart/__mocks__/area';
import LineMockData from '../../d3-chart/__mocks__/line';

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

const footerArgTypes: ArgTypes = {
  secondaryCtaView: {
    control: { type: 'select' },
    options: ['button', 'link'],
    description: 'Secondary CTA as a secondary button or a link',
  },
};

const layoutArgTypes: ArgTypes = {
  itemsCount: { control: { type: 'number', min: 1, max: 8 }, description: 'Number of list items (the 7th one has a long text)' },
};

const cardsArgTypes: ArgTypes = {
  cardsCount: { control: { type: 'select' }, options: [1, 2], description: 'One or two tier cards' },
  basicPromoLabel: { control: { type: 'text' }, description: 'Promo label of the Basic card; empty means no label' },
  guruPromoLabel: { control: { type: 'text' }, description: 'Promo label of the Guru card; empty means no label' },
};

console.log(defaults, actions.getArgs(), features.getArgs(), usage.getArgs(), trustLine.getArgs());

export const List: StoryObj<Parameters<typeof ListExample>[0]> = {
  args: { ...defaults, ...ArgsHelper.argsFor([actions, features, usage, trustLine]) },
  argTypes: ArgsHelper.typesFor([usage, trustLine, actions, features]),
  render: ListExample,
  decorators: [BoxOverlay],
};

export const InfoCards: StoryObj<Parameters<typeof InfoCardsExample>[0]> = {
  args: { ...defaults, ...ArgsHelper.argsFor([cards, actions, trustLine]) },
  argTypes: ArgsHelper.typesFor([actions, trustLine, cards]),
  render: InfoCardsExample,
  decorators: [BoxOverlay],
};

// export const ActionCards: StoryObj<Parameters<typeof ActionCardsExample>[0]> = {
//   args: { ...defaults, ...actions, ...cards, ...cardActions, ...cardsOptions, ...layoutOptions },
//   argTypes: { ...cardsArgTypes, ...layoutArgTypes },
//   render: ActionCardsExample,
//   decorators: [BoxOverlay],
// };
//
// export const LimitedTable: StoryObj<Parameters<typeof LimitedTableExample>[0]> = {
//   render: LimitedTableExample,
//   args: { ...limitedModeDefaultProps },
// };
