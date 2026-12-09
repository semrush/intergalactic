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
  cardsViewType: 'basic' | 'guru' | 'both';
};

type ActionCardsType = InfoCardsType & ActionsProps;

const defaultsInfo: InfoCardsType = {
  basicTitle: 'Basic',
  basicPrice: { value: '$99', period: 'mo' },
  basicPromoLabel: 'Billed today',
  guruTitle: 'Guru',
  guruPrice: { value: '$200', period: 'mo' },
  guruPromoLabel: 'Best for you',

  cardsViewType: 'both',
  basicFeaturesCount: 4,
  guruFeaturesCount: 4,
};

const defaultActions: ActionCardsType = {
  ...defaultsInfo,
  primaryCtaText: 'Start free 7-day trial',
  primaryViewType: 'button',
  secondaryCtaText: 'Get Basic',
  secondaryViewType: 'button',
};

class InfoCards extends ArgsHelper<'cards', InfoCardsType, NSLimits.TierCards.Card.InfoCard[]> {
  public override readonly defaultShow = true;

  public override getProps(args: Args<InfoCardsType, 'cards'>): NSLimits.TierCards.Card.InfoCard[] | undefined {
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

    if (args.cards_cardsViewType === 'both') {
      return [basicCard, guruCard];
    }
    if (args.cards_cardsViewType === 'basic') {
      return [basicCard];
    }
    if (args.cards_cardsViewType === 'guru') {
      return [guruCard];
    }
  }

  protected extendedArgTypes(): Partial<Record<keyof Args<InfoCardsType, 'cards'>, any>> {
    return {
      cards_cardsViewType: { control: { type: 'select' }, options: ['both', 'guru', 'basic'] },
      cards_basicFeaturesCount: { control: { type: 'number', min: 1, max: 8 } },
      cards_guruFeaturesCount: { control: { type: 'number', min: 1, max: 8 } },
    };
  }
}

class ActionCards extends ArgsHelper<'cards', ActionCardsType, NSLimits.TierCards.Card.ActionCard[]> {
  public override readonly defaultShow = true;

  public override getProps(args: Args<ActionCardsType, 'cards'> & Args<NSLimits.SeamlessPurchaseNotice.Props, 'spn'>): NSLimits.TierCards.Card.ActionCard[] | undefined {
    let primaryCta: NSLimits.Actions.BaseCta = { text: args.cards_primaryCtaText, action: fn() };

    if (args.cards_primaryViewType === 'buttonLink') {
      primaryCta = { text: args.cards_primaryCtaText, viewType: 'button', href: '#' };
    }

    let secondaryCta: NSLimits.Actions.BaseCta = { text: args.cards_secondaryCtaText, action: fn() };

    if (args.cards_secondaryViewType === 'link') {
      secondaryCta = { text: args.cards_secondaryCtaText, viewType: 'link', href: '#' };
    } else if (args.cards_secondaryViewType === 'buttonLink') {
      secondaryCta = { text: args.cards_secondaryCtaText, viewType: 'button', href: '#' };
    }

    const basicCard: NSLimits.TierCards.Card.ActionCard = {
      title: args.cards_basicTitle,
      price: args.cards_basicPrice,
      promoLabel: args.cards_basicPromoLabel,
      items: featureDefaults.features.map((fItem) => {
        return { count: fItem.changes![0], description: fItem.description };
      }).slice(0, args.cards_basicFeaturesCount),
      cta: secondaryCta,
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
      seamlessPurchase: seamlessPurchase.getProps(args),
    };

    if (args.cards_cardsViewType === 'both') {
      return [basicCard, guruCard];
    }
    if (args.cards_cardsViewType === 'basic') {
      return [basicCard];
    }
    if (args.cards_cardsViewType === 'guru') {
      return [guruCard];
    }
  }

  protected extendedArgTypes(): Partial<Record<keyof Args<ActionCardsType, 'cards'>, any>> {
    return {
      cards_cardsViewType: { control: { type: 'select' }, options: ['both', 'guru', 'basic'] },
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
    };
  }
}

export const infoCards = new InfoCards('cards', defaultsInfo);

export const actionCards = new ActionCards('cards', defaultActions);
