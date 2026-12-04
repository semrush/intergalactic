import { Flex, Box } from '@semcore/ui/base-components';
import { Chart } from '@semcore/ui/d3-chart';
import type { ArgTypes, Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';

import ActionCardsExample from './examples/overlay/ActionCards';
import { defaults, actions, features, cards, cardActions, cardsOptions, footerOptions } from './examples/overlay/defaults';
import InfoCardsExample from './examples/overlay/InfoCards';
import ListExample from './examples/overlay/List';
import { usageOptions } from './examples/usage/defaults';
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
        <Box position='absolute' inset='-20px'>
          <Story />
        </Box>
      </Box>
    ),
  ],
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
  args: { ...defaults, ...actions, ...features, ...footerOptions, ...usageOptions, showUsage: false },
  argTypes: { ...usageArgTypes, ...footerArgTypes },
  render: ListExample,
};

export const InfoCards: StoryObj<Parameters<typeof InfoCardsExample>[0]> = {
  args: { ...defaults, ...actions, ...cards, ...cardsOptions, ...footerOptions },
  argTypes: { ...cardsArgTypes, ...footerArgTypes },
  render: InfoCardsExample,
};

/** Action cards have no footer, so there is no trust line to toggle. */
const { trustLine: _trustLine, ...actionCardsDefaults } = defaults;

export const ActionCards: StoryObj<Parameters<typeof ActionCardsExample>[0]> = {
  args: { ...actionCardsDefaults, ...actions, ...cards, ...cardActions, ...cardsOptions },
  argTypes: cardsArgTypes,
  render: ActionCardsExample,
};
