import type { Intergalactic } from '@semcore/core';
import type { WithI18nEnhanceProps } from '@semcore/core/lib/utils/enhances/i18nEnhance';

import type { NSLimitsActions } from '../../inner-components/Actions/Actions.type';
import type { NSLimitsTierCards } from '../../inner-components/TierCards/Cards.type';
import type { NSLimitsTrustLine } from '../../inner-components/TrustLine/TrustLine.type';
import type { NSLimitsUsageMeter } from '../../inner-components/UsageMeter/UsageMeter.type';
import type { HeadingLevel } from '../../utils';
import type { NSSeamlessPurchaseNotice } from '../SeamlessPurchaseNotice/SeamlessPurchaseNotice.type';

declare namespace NSLimitsOverlay {
  type Features = NSLimitsActions.Cta & {
    features: NSLimitsTierCards.Item.Props[];
    /**
     * Props of the usage meter shown above the title. If not set, the usage meter isn't rendered
     */
    usage?: NSLimitsUsageMeter.Props;
    cards?: never;
    /**
     * Shows the "Cancel anytime" line under the actions. Pass an object to customize it, e.g. add a tooltip description
     * @default false
     */
    trustLine?: boolean | NSLimitsTrustLine.Props;
    seamlessPurchase?: NSSeamlessPurchaseNotice.Props;
  };
  type InfoCards = NSLimitsActions.Cta & {
    cards: [NSLimitsTierCards.Card.InfoCard, NSLimitsTierCards.Card.InfoCard];
    usage?: never;
    features?: never;
    /**
     * Shows the "Cancel anytime" line under the actions. Pass an object to customize it, e.g. add a tooltip description
     * @default false
     */
    trustLine?: boolean | NSLimitsTrustLine.Props;
    seamlessPurchase?: NSSeamlessPurchaseNotice.Props;
  };
  type ActionCards = Partial<Record<keyof NSLimitsActions.Cta, never>> & {
    cards: [NSLimitsTierCards.Card.ActionCard, NSLimitsTierCards.Card.ActionCard];
    usage?: never;
    features?: never;
    trustLine?: never;
    seamlessPurchase?: never;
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

    /**
     * State of overlay. In processing all buttons will be disabled.
     * @default default
     */
    state?: 'default' | 'processing';
  } & (Features | InfoCards | ActionCards);

  type Component = Intergalactic.Component<'div', Props>;
}

export type { NSLimitsOverlay };
