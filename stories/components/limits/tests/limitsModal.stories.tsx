import type { Meta, StoryObj } from '@storybook/react-vite';

import { ArgsHelper } from '../../../utils/ArgsHelper';
import { actions } from '../__mocks__/actions';
import { additionalLink } from '../__mocks__/additionalLink';
import { infoCards, actionCards } from '../__mocks__/cards';
import { defaults } from '../__mocks__/defaults';
import { features } from '../__mocks__/features';
import { seamlessPurchase } from '../__mocks__/seamlessPurchase';
import { trustLine } from '../__mocks__/trustLine';
import { usage } from '../__mocks__/usage';
import { LimitsProviderDecorator } from '../limitsProviderDecorator';
import renderActionCardsModal, { defaultActionCardsProps } from './examples/modal/ActionCards';
import renderModalWidthAdvancedCustom, { defaultAdvancedCustomProps } from './examples/modal/AdvancedCustom';
import renderModalWidthAdvancedImage, { defaultAdvancedImageProps } from './examples/modal/AdvancedImage';
import renderModalWidthAdvancedSteps, { defaultAdvancedStepsProps } from './examples/modal/AdvancedSteps';
import renderCardsModal, { defaultInfoCardsProps } from './examples/modal/InfoCards';
import renderListModal, { defaultListProps } from './examples/modal/List';

const meta: Meta = {
  title: 'Components/Limits/Tests/Modal',
};

export default meta;

export const List: StoryObj<Parameters<typeof renderListModal>[0]> = {
  render: renderListModal,
  argTypes: ArgsHelper.typesFor([defaults, additionalLink, actions, features, usage, trustLine, seamlessPurchase]),
  args: defaultListProps,
  decorators: [LimitsProviderDecorator],
};

export const InfoCards: StoryObj<Parameters<typeof renderCardsModal>[0]> = {
  render: renderCardsModal,
  argTypes: ArgsHelper.typesFor([defaults, additionalLink, actions, infoCards, trustLine, seamlessPurchase]),
  args: defaultInfoCardsProps,
  decorators: [LimitsProviderDecorator],
};

export const ActionCards: StoryObj<Parameters<typeof renderActionCardsModal>[0]> = {
  render: renderActionCardsModal,
  argTypes: ArgsHelper.typesFor([defaults, actionCards, seamlessPurchase]),
  args: defaultActionCardsProps,
  decorators: [LimitsProviderDecorator],
};

export const AdvancedSteps: StoryObj<Parameters<typeof renderModalWidthAdvancedSteps>[0]> = {
  render: renderModalWidthAdvancedSteps,
  argTypes: ArgsHelper.typesFor([defaults, additionalLink, actions, features, usage, trustLine, seamlessPurchase]),
  args: defaultAdvancedStepsProps,
  decorators: [LimitsProviderDecorator],
};

export const AdvancedImage: StoryObj<Parameters<typeof renderModalWidthAdvancedImage>[0]> = {
  render: renderModalWidthAdvancedImage,
  argTypes: ArgsHelper.typesFor([defaults, additionalLink, actions, features, usage, trustLine, seamlessPurchase]),
  args: defaultAdvancedImageProps,
  decorators: [LimitsProviderDecorator],
};

export const AdvancedCustom: StoryObj<Parameters<typeof renderModalWidthAdvancedCustom>[0]> = {
  render: renderModalWidthAdvancedCustom,
  argTypes: ArgsHelper.typesFor([defaults, additionalLink, actions, features, usage, trustLine, seamlessPurchase]),
  args: defaultAdvancedCustomProps,
  decorators: [LimitsProviderDecorator],
};
