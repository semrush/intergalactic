import type { NSBox, NSFlex } from '@semcore/base-components';
import type { Intergalactic } from '@semcore/core';

declare namespace NSLimiTiertCards {
  type Theme = 'default' | 'accent';

  type HeadingLevel = 2 | 3 | 4 | 5 | 6;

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

    type Component = Intergalactic.Component<'li', NSBox.Props & Props>;
  }
  namespace List {
    type Props = {
      items: Item.Props[];
    };

    type Component = Intergalactic.Component<'ul', NSFlex.Props & Props> & {
      Item: NSLimiTiertCards.Item.Component;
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
      theme: Theme;
      items: Item.Props[];
      headingLevel?: HeadingLevel;
      promoLabel?: string;
    };

    type InfoCard = Card.BaseProps & {
      cta?: never;
      includeSPN?: never;
      spn?: never;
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
      includeSPN?: true;
      /** Subscription pricing notice shown when includeSPN is enabled. */
      spn?: React.ReactNode;
    };

    type Props = InfoCard | ActionCard;

    type Component = Intergalactic.Component<'div', NSBox.Props & Props> & {
      List: NSLimiTiertCards.List.Component;
    };
  }
}

export type {
  NSLimiTiertCards,
};
