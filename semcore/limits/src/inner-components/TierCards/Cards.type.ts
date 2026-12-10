import type { NSBox, NSFlex } from '@semcore/base-components';
import type { Intergalactic } from '@semcore/core';
import type { NSList } from '@semcore/typography';

import type { NSSeamlessPurchaseNotice } from '../../components/SeamlessPurchaseNotice/SeamlessPurchaseNotice.type';
import type { NextHeadingLevel } from '../../utils';

declare namespace NSLimitsTierCards {
  type Theme = 'default' | 'accent';

  type HeadingLevel = NextHeadingLevel;

  namespace Item {
    type Props = {
      description: string;
      changes: [number, number];
      count?: never;
    } | {
      description: string;
      changes?: never;
      count: number;
    } | {
      description: string;
      changes?: never;
      count?: never;
    };

    type Component = Intergalactic.Component<'li', NSList.Item.Props & Props>;
  }
  namespace List {
    type Props = {
      items: Item.Props[];
    };

    type Component = Intergalactic.Component<'ul', NSList.Props & Props> & {
      Item: NSLimitsTierCards.Item.Component;
    };
  }
  namespace Card {
    type Price = {
      /** Formatted price */
      value: string;
      /** Billing period shown after a slash. If not set, only the value is shown */
      period?: string;
    };

    type BaseProps = {
      title: string;
      price: string | Price;
      theme?: Theme;
      items: Item.Props[];
      headingLevel?: HeadingLevel;
      promoLabel?: string;
    };

    type InfoCard = Card.BaseProps & {
      cta?: never;
      seamlessPurchase?: never;
    };

    type ActionCard = Card.BaseProps & {
      cta: {
        text: string;
        action: (event: React.SyntheticEvent) => void;
        href?: never;
      } | {
        text: string;
        href: string;
        action?: never;
      };
      seamlessPurchase?: NSSeamlessPurchaseNotice.Props;
    };

    type Props = InfoCard | ActionCard;

    type Component = Intergalactic.Component<'div', NSBox.Props & Props> & {
      List: NSLimitsTierCards.List.Component;
    };
  }

  namespace Cards {
    type Props = {
      cards: [Card.Props, Card.Props];
      headingLevel: HeadingLevel;
    };

    type Component = Intergalactic.Component<'div', NSFlex.Props & Props>;
  }
}

export type {
  NSLimitsTierCards,
};
