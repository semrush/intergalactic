import type { NSLimits } from '@semcore/limits';

import { defaults as featureDefaults } from './features';
import type { Args } from '../../../utils/ArgsHelper';
import { ArgsHelper } from '../../../utils/ArgsHelper';
import { features } from '../tests/examples/overlay/defaults';

type CardsType = {

  basicTitle: string;
  basicPrice: NSLimits.TierCards.Card.BaseProps['price'];
  basicPromoLabel?: NSLimits.TierCards.Card.BaseProps['promoLabel'];

  guruTitle: string;
  guruPrice: NSLimits.TierCards.Card.BaseProps['price'];
  guruPromoLabel?: NSLimits.TierCards.Card.BaseProps['promoLabel'];

  basicFeaturesCount: number;
  guruFeaturesCount: number;
  cardsViewType: 'basic' | 'guru' | 'both';
};

const defaults: CardsType = {
  basicTitle: 'Basic',
  basicPrice: { value: '$99', period: 'mo' },
  guruTitle: 'Guru',
  guruPrice: { value: '$200', period: 'mo' },
  guruPromoLabel: 'Best for you',

  // basic: {
  //   title: 'Basic',
  //   price: { value: '$99', period: 'mo' },
  //   items: features.features.map((fItem) => {
  //     return { count: fItem.changes[0], description: fItem.description };
  //   }),
  // },
  // guru: {
  //   title: 'Guru',
  //   price: { value: '$200', period: 'mo' },
  //   theme: 'accent' as const,
  //   promoLabel: 'Best for you',
  //   items: features.features.map((fItem) => {
  //     return { count: fItem.changes[1], description: fItem.description };
  //   }),
  // },
  cardsViewType: 'both',
  basicFeaturesCount: 4,
  guruFeaturesCount: 4,
};

class Cards extends ArgsHelper<'cards', CardsType, NSLimits.Overlay.Props['cards']> {
  public override readonly defaultShow = true;

  public override getProps(args: Args<CardsType, 'cards'>): NSLimits.Overlay.Props['cards'] {
    const basicCard = {
      title: args.cards_basicTitle,
      price: args.cards_basicPrice,
      promoLabel: args.cards_basicPromoLabel,
      items: features.features.map((fItem) => {
        return { count: fItem.changes[0], description: fItem.description };
      }).slice(0, args.cards_basicFeaturesCount),
    };

    const guruCard = {
      title: args.cards_guruTitle,
      price: args.cards_guruPrice,
      theme: 'accent' as const,
      promoLabel: args.cards_guruPromoLabel,
      items: features.features.map((fItem) => {
        return { count: fItem.changes[1], description: fItem.description };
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

  protected extendedArgTypes(): Partial<Record<keyof Args<CardsType, 'cards'>, any>> {
    return {
      cards_cardsViewType: { control: { type: 'select' }, options: ['both', 'guru', 'base'] },
    };
  }
}

export const cards = new Cards('cards', defaults);
