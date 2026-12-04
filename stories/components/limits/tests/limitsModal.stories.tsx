import type { Meta, StoryObj } from '@storybook/react-vite';

import { defaults, actions, cards, features, cardActions, trustLine } from '../__mocks__/defaults';
import renderActionCardsModal from './examples/modal/ActionCards';
import renderModalWidthAdvancedCustom from './examples/modal/AdvancedCustom';
import renderModalWidthAdvancedImage from './examples/modal/AdvancedImage';
import renderModalWidthAdvancedSteps from './examples/modal/AdvancedSteps';
import { steps, additionalLink } from './examples/modal/defaults';
import renderCardsModal from './examples/modal/InfoCards';
import renderListModal from './examples/modal/List';
import { defaults as usageDefaults } from './examples/usage/defaults';

const meta: Meta = {
  title: 'Components/Limits/Tests/Modal',
};

export default meta;

export const List: StoryObj<Parameters<typeof renderListModal>[0]> = {
  render: renderListModal,
  argTypes: {
    ...trustLine.argType,
  },
  args: { ...defaults, ...actions, ...features, ...additionalLink },
};

export const InfoCards: StoryObj<Parameters<typeof renderCardsModal>[0]> = {
  render: renderCardsModal,
  args: { ...defaults, ...actions, ...cards, ...additionalLink },
};

export const ActionCards: StoryObj<Parameters<typeof renderActionCardsModal>[0]> = {
  render: renderActionCardsModal,
  args: { ...defaults, ...cardActions, ...cards },
};

export const AdvancedSteps: StoryObj<Parameters<typeof renderModalWidthAdvancedSteps>[0]> = {
  render: renderModalWidthAdvancedSteps,
  args: { ...defaults, ...actions, steps, ...features, ...additionalLink },
};

export const AdvancedImage: StoryObj<Parameters<typeof renderModalWidthAdvancedImage>[0]> = {
  render: renderModalWidthAdvancedImage,
  args: { ...defaults, ...actions, ...features, usage: usageDefaults, ...additionalLink },
};

export const AdvancedCustom: StoryObj<Parameters<typeof renderModalWidthAdvancedCustom>[0]> = {
  render: renderModalWidthAdvancedCustom,
  args: { ...defaults, ...actions, ...features, ...additionalLink },
};
