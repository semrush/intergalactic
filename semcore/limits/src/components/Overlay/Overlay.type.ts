import type { Intergalactic } from '@semcore/core';
import type { WithI18nEnhanceProps } from '@semcore/core/lib/utils/enhances/i18nEnhance';

import type { NSLimitsActions } from '../../inner-components/Actions/Actions.type';
import type { NSLimitsTierCards } from '../../inner-components/TierCards/Cards.type';
import type { NSLimitsTrustLine } from '../../inner-components/TrustLine/TrustLine.type';
import type { NSLimitsUsageMeter } from '../../inner-components/UsageMeter/UsageMeter.type';
import type { HeadingLevel } from '../../utils';
import type { NSSeamlessPurchaseNotice } from '../SeamlessPurchaseNotice/SeamlessPurchaseNotice.type';

declare namespace NSLimitsOverlay {
  type Footer = NSLimitsActions.Cta & {
    /**
     * Shows the "Cancel anytime" line under the actions. Pass an object to customize it, e.g. add a tooltip description
     * @default false
     */
    trustLine?: boolean | NSLimitsTrustLine.Props;
    /**
     * Props of seamless purchase notice. If not set, the seamless purchase notice isn't rendered
     */
    seamlessPurchase?: NSSeamlessPurchaseNotice.Props;
  };

  type Features = Footer & {
    /**
     * Props of the usage meter shown above the title. If not set, the usage meter isn't rendered
     */
    usage?: NSLimitsUsageMeter.Props;
    /**
     * List of features
     */
    features: NSLimitsTierCards.Item.Props[];
    cards?: never;
  };
  type InfoCards = Footer & {
    /**
     * Cards with tier name, price and list of features
     */
    cards: [NSLimitsTierCards.Card.InfoCard, NSLimitsTierCards.Card.InfoCard];
    usage?: never;
    features?: never;
  };
  type ActionCards = Partial<Record<keyof Footer, never>> & {
    /**
     * Cards with tier name, price and list of features
     */
    cards: [NSLimitsTierCards.Card.ActionCard, NSLimitsTierCards.Card.ActionCard];
    usage?: never;
    features?: never;
  };

  type Props = WithI18nEnhanceProps & {
    /**
     * Title of the overlay
     */
    title: React.ReactNode;
    /**
     * Text under the title that explains the limitation
     */
    description: React.ReactNode;
    /**
     * Heading level of the title. Should match the page outline
     * @default 3
     */
    headingLevel?: HeadingLevel;
  } & (Features | InfoCards | ActionCards);

  type Component = Intergalactic.Component<'div', Props>;
}

export type { NSLimitsOverlay };
