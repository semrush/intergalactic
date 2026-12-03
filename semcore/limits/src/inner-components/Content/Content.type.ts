import type { Intergalactic } from '@semcore/core';
import type { WithI18nEnhanceProps } from '@semcore/core/lib/utils/enhances/i18nEnhance';

import type { HeadingLevel } from '../../utils';
import type { NSLimitsActions } from '../Actions/Actions.type';
import type { NSLimitsTierCards } from '../TierCards/Cards.type';
import type { NSLimitsTrustLine } from '../TrustLine/TrustLine.type';
import type { NSLimitsUsageMeter } from '../UsageMeter/UsageMeter.type';

declare namespace NSLimitsContent {
  type Features = NSLimitsActions.Cta & {
    features: NSLimitsTierCards.Item.Props[];
    /**
     * Props of the usage meter shown above the title. If not set, the usage meter isn't rendered
     */
    usage?: NSLimitsUsageMeter.Props;
    cards?: never;
  };
  type InfoCards = NSLimitsActions.Cta & {
    cards: NSLimitsTierCards.Card.InfoCard[];
    usage?: never;
    features?: never;
  };
  type ActionCards = Partial<Record<keyof NSLimitsActions.Cta, never>> & {
    cards: NSLimitsTierCards.Card.ActionCard[];
    usage?: never;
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
    headingLevel?: HeadingLevel;
  } & (Features | InfoCards | ActionCards);

  type Component = Intergalactic.Component<'div', Props>;
}

export type { NSLimitsContent };
