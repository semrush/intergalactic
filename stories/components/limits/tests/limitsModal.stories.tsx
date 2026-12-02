import type { Meta, StoryObj } from '@storybook/react-vite';

import { defaults, actions, cards, steps } from './examples/modal/defaults';
import renderActionCardsModal from './examples/modal/modal_with_action_cards';
import renderModalWidthAdvancedSteps from './examples/modal/modal_with_advanced_steps';
import renderCardsModal from './examples/modal/modal_with_cards';
import renderListModal from './examples/modal/modal_with_list';

const meta: Meta = {
  title: 'Components/Limits/Tests/Modal',
};

export default meta;

export const List: StoryObj<Parameters<typeof renderListModal>[0]> = {
  render: renderListModal,
  args: { ...defaults, ...actions },
};

export const TwoCards: StoryObj<Parameters<typeof renderCardsModal>[0]> = {
  render: renderCardsModal,
  args: { ...defaults, ...actions, ...cards },
};

export const TwoActionCards: StoryObj<Parameters<typeof renderCardsModal>[0]> = {
  render: renderActionCardsModal,
  args: { ...defaults, ...actions, ...cards },
};

export const ListWithAdvancedSteps: StoryObj<Parameters<typeof renderModalWidthAdvancedSteps>[0]> = {
  render: renderModalWidthAdvancedSteps,
  args: { ...defaults, ...actions, steps },
};
