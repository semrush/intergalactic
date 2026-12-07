import type { Meta, StoryObj } from '@storybook/react-vite';

import { ArgsHelper } from '../../../utils/ArgsHelper';
import { actions } from '../__mocks__/actions';
import { infoCards, actionCards } from '../__mocks__/cards';
import { features } from '../__mocks__/features';
import { trustLine } from '../__mocks__/trustLine';
import { usage } from '../__mocks__/usage';
import renderActionCardsModal from './examples/modal/ActionCards';
import renderModalWidthAdvancedCustom from './examples/modal/AdvancedCustom';
import renderModalWidthAdvancedImage from './examples/modal/AdvancedImage';
import renderModalWidthAdvancedSteps from './examples/modal/AdvancedSteps';
import { defaults, steps, additionalLink } from './examples/modal/defaults';
import renderCardsModal from './examples/modal/InfoCards';
import renderListModal from './examples/modal/List';

const meta: Meta = {
  title: 'Components/Limits/Tests/Modal',
};

export default meta;

export const List: StoryObj<Parameters<typeof renderListModal>[0]> = {
  render: renderListModal,
  argTypes: ArgsHelper.typesFor([actions, features, usage, trustLine]),
  args: { ...defaults, ...additionalLink, ...ArgsHelper.argsFor([actions, features, usage, trustLine]) },
};

export const InfoCards: StoryObj<Parameters<typeof renderCardsModal>[0]> = {
  render: renderCardsModal,
  argTypes: ArgsHelper.typesFor([actions, infoCards, trustLine]),
  args: { ...defaults, ...additionalLink, ...ArgsHelper.argsFor([actions, infoCards, trustLine]) },
};

export const ActionCards: StoryObj<Parameters<typeof renderActionCardsModal>[0]> = {
  render: renderActionCardsModal,
  argTypes: ArgsHelper.typesFor([actionCards]),
  args: { ...defaults, ...ArgsHelper.argsFor([actionCards]) },
};

export const AdvancedSteps: StoryObj<Parameters<typeof renderModalWidthAdvancedSteps>[0]> = {
  render: renderModalWidthAdvancedSteps,
  argTypes: ArgsHelper.typesFor([actions, features, usage, trustLine]),
  args: { ...defaults, ...additionalLink, steps, ...ArgsHelper.argsFor([actions, features, usage, trustLine]) },
};

export const AdvancedImage: StoryObj<Parameters<typeof renderModalWidthAdvancedImage>[0]> = {
  render: renderModalWidthAdvancedImage,
  argTypes: ArgsHelper.typesFor([actions, features, usage, trustLine]),
  args: { ...defaults, ...additionalLink, ...ArgsHelper.argsFor([actions, features, usage, trustLine]) },
};

export const AdvancedCustom: StoryObj<Parameters<typeof renderModalWidthAdvancedCustom>[0]> = {
  render: renderModalWidthAdvancedCustom,
  argTypes: ArgsHelper.typesFor([actions, features, usage, trustLine]),
  args: { ...defaults, ...additionalLink, ...ArgsHelper.argsFor([actions, features, usage, trustLine]) },
};
