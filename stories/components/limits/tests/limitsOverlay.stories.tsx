import { Box } from '@semcore/ui/base-components';
import { Chart } from '@semcore/ui/d3-chart';
import type { ArgTypes, Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';

// import { defaults, actions, features, cards, cardActions } from '../__mocks__/defaults';
import ActionCardsExample from './examples/overlay/ActionCards';
import { defaults, actions, features, cards, cardActions, cardsOptions, footerOptions, layoutOptions, overlayExtended } from './examples/overlay/defaults';
import InfoCardsExample from './examples/overlay/InfoCards';
import LimitedTableExample, { limitedModeDefaultProps } from './examples/overlay/LimitedTable';
import ListExample from './examples/overlay/List';
import ListWithUsageExample from './examples/overlay/ListWithUsage';
import { usageOptions, defaults as usageDefaults } from './examples/usage/defaults';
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
  trustLine: { control: { type: 'boolean' }, description: '"Cancel anytime" under the actions' },
  trustLineDescription: {
    control: { type: 'text' },
    description: 'Tooltip next to "Cancel anytime"; empty means no info icon',
    if: { arg: 'trustLine' },
  },
  secondaryCtaView: {
    control: { type: 'select' },
    options: ['button', 'link'],
    description: 'Secondary CTA as a secondary button or a link',
  },
};

const layoutArgTypes: ArgTypes = {
  itemsCount: { control: { type: 'number', min: 1, max: 8 }, description: 'Number of list items (the 7th one has a long text)' },
  w: { control: { type: 'number' }, description: 'Stand width, e.g. 800 or 360 as in Figma; empty fills the story' },
};

const cardsArgTypes: ArgTypes = {
  cardsCount: { control: { type: 'select' }, options: [1, 2], description: 'One or two tier cards' },
  basicPromoLabel: { control: { type: 'text' }, description: 'Promo label of the Basic card; empty means no label' },
  guruPromoLabel: { control: { type: 'text' }, description: 'Promo label of the Guru card; empty means no label' },
};

const usageArgTypes: ArgTypes = {
  showUsage: { control: { type: 'boolean' }, description: 'Limit progress bar above the title' },
  usageFeature: { control: { type: 'text' }, if: { arg: 'showUsage' } },
  usageValue: { control: { type: 'number' }, if: { arg: 'showUsage' } },
  usageMin: { control: { type: 'number' }, if: { arg: 'showUsage' } },
  usageMax: { control: { type: 'number' }, if: { arg: 'showUsage' } },
  usageState: { control: { type: 'select' }, options: ['normal', 'warning'], if: { arg: 'showUsage' } },
};

export const List: StoryObj<Parameters<typeof ListExample>[0]> = {
  args: { ...defaults, ...actions, ...features, ...footerOptions, ...usageOptions, showUsage: false, ...layoutOptions },
  argTypes: { ...usageArgTypes, ...footerArgTypes, ...layoutArgTypes },
  // args: { ...defaults, ...actions, ...features, ...overlayExtended },
  render: ListExample,
  decorators: [BoxOverlay],
};

export const ListWithUsage: StoryObj<Parameters<typeof ListWithUsageExample>[0]> = {
  args: { ...defaults, ...actions, ...features, usage: usageDefaults, ...overlayExtended },
  render: ListWithUsageExample,
};

export const InfoCards: StoryObj<Parameters<typeof InfoCardsExample>[0]> = {
  args: { ...defaults, ...actions, ...cards, ...cardsOptions, ...footerOptions, ...layoutOptions },
  argTypes: { ...cardsArgTypes, ...footerArgTypes, ...layoutArgTypes },
  // args: { ...defaults, ...actions, ...cards, ...overlayExtended },
  render: InfoCardsExample,
  decorators: [BoxOverlay],
};

/** Action cards have no footer, so there is no trust line to toggle. */
const { trustLine: _trustLine, ...actionCardsDefaults } = defaults;

export const ActionCards: StoryObj<Parameters<typeof ActionCardsExample>[0]> = {
  args: { ...actionCardsDefaults, ...actions, ...cards, ...cardActions, ...cardsOptions, ...layoutOptions },
  argTypes: { ...cardsArgTypes, ...layoutArgTypes },
  // args: { ...defaults, ...actions, ...cards, ...cardActions, ...overlayExtended },
  render: ActionCardsExample,
  decorators: [BoxOverlay],
};

export const LimitedTable: StoryObj<Parameters<typeof LimitedTableExample>[0]> = {
  render: LimitedTableExample,
  args: { ...limitedModeDefaultProps },
};
