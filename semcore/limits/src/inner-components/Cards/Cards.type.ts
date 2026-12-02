import type { NSBox, NSFlex } from '@semcore/base-components';
import type { Intergalactic } from '@semcore/core';

declare namespace NSLimitCards {
  namespace Item {
    type Props = {
      text: string;
      changes: [number, number];
      count?: never;
    } | {
      text: string;
      changes?: never;
      count: number;
    };

    type Component = Intergalactic.Component<'li', NSBox.Props & Props>;
  }
  namespace List {
    type Props = {
      items: Item.Props[];
    };

    type Component = Intergalactic.Component<'ul', NSFlex.Props & Props> & {
      Item: NSLimitCards.Item.Component;
    };
  }
  namespace Card {
    type BaseProps = {
      title: string;
      price: string;
      theme: 'neutral' | 'accent';
      items: Item.Props[];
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
      List: NSLimitCards.List.Component;
    };
  }
}

export type {
  NSLimitCards,
};
