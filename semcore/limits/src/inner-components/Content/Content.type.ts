import type { Intergalactic } from '@semcore/core';
import type { WithI18nEnhanceProps } from '@semcore/core/lib/utils/enhances/i18nEnhance';

import type { Cta } from '../Actions/Actions.type';
import type { NSLimiTiertCards } from '../TierCards/Cards.type';
import type { NSLimitsTrustLine } from '../TrustLine/TrustLine.type';
import type { NSLimitsUsageMeter } from '../UsageMeter/UsageMeter.type';

declare namespace NSLimitsContent {
  type Features = Cta & {
    features: NSLimiTiertCards.Item.Props[];
    cards?: never;
  };
  type InfoCards = Cta & {
    cards: NSLimiTiertCards.Card.InfoCard[] | NSLimiTiertCards.Card.ActionCard[];
    features?: never;
  };
  type ActionCards = Partial<Record<keyof Cta, never>> & {
    cards: NSLimiTiertCards.Card.ActionCard[];
    features?: never;
  };

  type Props = WithI18nEnhanceProps & {
    /**
     * Title of the overlay
     */
    title: string;
    /**
     * Text under the title that explains the limitation
     */
    description?: React.ReactNode;
    /**
     * Heading level of the title. Should match the page outline
     * @default 3
     */
    headingLevel?: 1 | 2 | 3 | 4 | 5;
    /**
     * Props of the usage meter shown above the title. If not set, the usage meter isn't rendered
     */
    usage?: NSLimitsUsageMeter.Props;
    /**
     * Shows the "Cancel anytime" trust line in the actions area. Pass an object to add a tooltip with details.
     */
    trustLine?: true | NSLimitsTrustLine.Props;
  } & (Features | InfoCards | ActionCards);

  type Component = Intergalactic.Component<'div', Props>;
}

export type { NSLimitsContent };
