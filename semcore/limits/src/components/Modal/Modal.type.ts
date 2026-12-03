import type { Intergalactic } from '@semcore/core';
import type { NSModal } from '@semcore/modal';

import type { NSLimitsSteps } from '../../inner-components/Steps/Steps.type';
import type { NSLimitsTierCards } from '../../inner-components/TierCards/Cards.type';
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
    items: NSLimitsTierCards.Item.Props[];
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
    cards: NSLimitsTierCards.Card.InfoCard[];
  };

  type ActionCards = {
    cards: NSLimitsTierCards.Card.ActionCard[];
  };

  type Props = NSModal.Props & {
    title: string;
    description?: React.ReactNode;
  } & (ListModal | Advanced | InfoCards | ActionCards);

  type Component = Intergalactic.Component<'div', Props>;
}

export type { NSLimitsModal };
