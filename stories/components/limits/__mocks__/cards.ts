import type { NSLimits } from '@semcore/limits';
import { fn } from 'storybook/test';

import type { ActionsProps } from './actions';
import { defaults as featureDefaults } from './features';
import { seamlessPurchase } from './seamlessPurchase';
import type { Args } from '../../../utils/ArgsHelper';
import { ArgsHelper } from '../../../utils/ArgsHelper';

type InfoCardsType = {

  basicTitle: string;
  basicPrice: NSLimits.TierCards.Card.BaseProps['price'];
  basicPromoLabel: NSLimits.TierCards.Card.BaseProps['promoLabel'];

  guruTitle: string;
  guruPrice: NSLimits.TierCards.Card.BaseProps['price'];
  guruPromoLabel: NSLimits.TierCards.Card.BaseProps['promoLabel'];

  basicFeaturesCount: number;
  guruFeaturesCount: number;
};

type ActionCardsType = InfoCardsType & ActionsProps & {
  /** Which cards get the seamless purchase message when it is turned on. */
  seamlessPurchaseCards: 'basic' | 'guru' | 'both';
};

const defaultsInfo: InfoCardsType = {
  basicTitle: 'Basic',
  basicPrice: { value: '$99', period: 'mo' },
  basicPromoLabel: 'Billed today',
  guruTitle: 'Guru',
  guruPrice: { value: '$200', period: 'mo' },
  guruPromoLabel: 'Best for you',

  basicFeaturesCount: 4,
  guruFeaturesCount: 4,
};

const defaultActions: ActionCardsType = {
  ...defaultsInfo,
  primaryCtaText: 'Start free 7-day trial',
  primaryViewType: 'button',
  primaryDisabled: false,
  secondaryCtaText: 'Get Basic',
  secondaryViewType: 'button',
  seamlessPurchaseCards: 'guru',
  secondaryDisabled: false,
};

class InfoCards extends ArgsHelper<'cards', InfoCardsType, [NSLimits.TierCards.Card.InfoCard, NSLimits.TierCards.Card.InfoCard]> {
  public override readonly defaultShow = true;

  public override getProps(args: Args<InfoCardsType, 'cards'>): [NSLimits.TierCards.Card.InfoCard, NSLimits.TierCards.Card.InfoCard] {
    const basicCard: NSLimits.TierCards.Card.InfoCard = {
      title: args.cards_basicTitle,
      price: args.cards_basicPrice,
      promoLabel: args.cards_basicPromoLabel,
      items: featureDefaults.features.map((fItem) => {
        return { count: fItem.changes![0], description: fItem.description };
      }).slice(0, args.cards_basicFeaturesCount),
    };

    const guruCard: NSLimits.TierCards.Card.InfoCard = {
      title: args.cards_guruTitle,
      price: args.cards_guruPrice,
      theme: 'accent' as const,
      promoLabel: args.cards_guruPromoLabel,
      items: featureDefaults.features.map((fItem) => {
        return { count: fItem.changes![1], description: fItem.description };
      }).slice(0, args.cards_guruFeaturesCount),
    };

    return [basicCard, guruCard];
  }

  protected extendedArgTypes(): Partial<Record<keyof Args<InfoCardsType, 'cards'>, any>> {
    return {
      cards_basicFeaturesCount: { control: { type: 'number', min: 1, max: 8 } },
      cards_guruFeaturesCount: { control: { type: 'number', min: 1, max: 8 } },
    };
  }
}

class ActionCards extends ArgsHelper<'cards', ActionCardsType, [NSLimits.TierCards.Card.ActionCard, NSLimits.TierCards.Card.ActionCard]> {
  public override readonly defaultShow = true;

  public override getProps(args: Args<ActionCardsType, 'cards'> & Args<NSLimits.SeamlessPurchaseNotice.Props, 'spn'>): [NSLimits.TierCards.Card.ActionCard, NSLimits.TierCards.Card.ActionCard] {
    const primaryDisabled = args.cards_primaryDisabled;
    let primaryCta: NSLimits.Actions.BaseCta = { text: args.cards_primaryCtaText, action: fn(), disabled: primaryDisabled };

    if (args.cards_primaryViewType === 'buttonLink') {
      primaryCta = { text: args.cards_primaryCtaText, viewType: 'button', href: '#', disabled: primaryDisabled };
    }

    const secondaryDisabled = args.cards_secondaryDisabled;
    let secondaryCta: NSLimits.Actions.BaseCta = { text: args.cards_secondaryCtaText, action: fn(), disabled: secondaryDisabled };

    if (args.cards_secondaryViewType === 'link') {
      secondaryCta = { text: args.cards_secondaryCtaText, viewType: 'link', href: '#', disabled: secondaryDisabled };
    } else if (args.cards_secondaryViewType === 'buttonLink') {
      secondaryCta = { text: args.cards_secondaryCtaText, viewType: 'button', href: '#', disabled: secondaryDisabled };
    }

    const basicCard: NSLimits.TierCards.Card.ActionCard = {
      title: args.cards_basicTitle,
      price: args.cards_basicPrice,
      promoLabel: args.cards_basicPromoLabel,
      items: featureDefaults.features.map((fItem) => {
        return { count: fItem.changes![0], description: fItem.description };
      }).slice(0, args.cards_basicFeaturesCount),
      cta: secondaryCta,
      seamlessPurchase: args.cards_seamlessPurchaseCards !== 'guru' ? seamlessPurchase.getProps(args) : undefined,
    };

    const guruCard: NSLimits.TierCards.Card.ActionCard = {
      title: args.cards_guruTitle,
      price: args.cards_guruPrice,
      theme: 'accent' as const,
      promoLabel: args.cards_guruPromoLabel,
      items: featureDefaults.features.map((fItem) => {
        return { count: fItem.changes![1], description: fItem.description };
      }).slice(0, args.cards_guruFeaturesCount),
      cta: primaryCta,
      seamlessPurchase: args.cards_seamlessPurchaseCards !== 'basic' ? seamlessPurchase.getProps(args) : undefined,
    };

    return [basicCard, guruCard];
  }

  protected extendedArgTypes(): Partial<Record<keyof Args<ActionCardsType, 'cards'>, any>> {
    return {
      cards_basicFeaturesCount: { control: { type: 'number', min: 1, max: 8 } },
      cards_guruFeaturesCount: { control: { type: 'number', min: 1, max: 8 } },
      cards_secondaryViewType: {
        control: { type: 'select' },
        options: ['button', 'buttonLink'],
      },
      cards_primaryViewType: {
        control: { type: 'select' },
        options: ['button', 'buttonLink'],
      },
      cards_seamlessPurchaseCards: { control: { type: 'select' }, options: ['guru', 'basic', 'both'], if: { arg: 'spn__show' } },
    };
  }
}

export const infoCards = new InfoCards('cards', defaultsInfo);

export const actionCards = new ActionCards('cards', defaultActions);
