import type { Intergalactic } from '@semcore/core';
import type { NSModal } from '@semcore/modal';

import type { NSLimitCards } from '../../inner-components/Cards/Cards.type';
import type { NSLimitsSteps } from '../../inner-components/Steps/Steps.type';
import type { NSLimitsTrustLine } from '../../inner-components/TrustLine/TrustLine.type';

declare namespace NSLimitsModal {

  type Cta = {
    /**
     * Main call to action, usually a primary button.
     */
    primaryCta: {
      text: string;
      action: (event: React.SyntheticEvent) => void;
    };
    /**
     * Secondary call to action, usually a link or secondary button.
     */
    secondaryCta: {
      text: string;
      action: (event: React.SyntheticEvent) => void;
      href?: never;
    } | {
      text: string;
      href: string;
      action?: never;
    };
  };

  type ListModal = Cta & {
    items: NSLimitCards.Item.Props[];
  };

  type Advanced = ListModal & (
    {
      advancedSteps?: NSLimitsSteps.Props;
    } | {
      advancedImage?: any;
    } | {
      advancedCustom?: React.ReactNode;
    }
  );

  type InfoCards = Cta & {
    cards: NSLimitCards.Card.InfoCard[];
  };

  type ActionCards = {
    cards: NSLimitCards.Card.ActionCard[];
  };

  type Props = NSModal.Props & {
    title: string;
    description?: React.ReactNode;
  } & (ListModal | Advanced | InfoCards | ActionCards);

  type Component = Intergalactic.Component<'div', Props>;
}

export type { NSLimitsModal };
