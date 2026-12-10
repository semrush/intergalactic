import type { Intergalactic } from '@semcore/core';
import type { WithI18nEnhanceProps } from '@semcore/core/lib/utils/enhances/i18nEnhance';
import type { NSModal } from '@semcore/modal';

import type { NSSeamlessPurchaseNotice } from '../../components/SeamlessPurchaseNotice/SeamlessPurchaseNotice.type';
import type { NSLimitsActions } from '../../inner-components/Actions/Actions.type';
import type { NSLimitsSteps } from '../../inner-components/Steps/Steps.type';
import type { NSLimitsTierCards } from '../../inner-components/TierCards/Cards.type';
import type { NSLimitsTrustLine } from '../../inner-components/TrustLine/TrustLine.type';
import type { NSLimitsUsageMeter } from '../../inner-components/UsageMeter/UsageMeter.type';
import type { HeadingLevel } from '../../utils';

declare namespace NSLimitsModal {
  type ListModal = NSLimitsActions.Cta & {
    features: NSLimitsTierCards.Item.Props[];
    /**
     * Props of the usage meter shown above the title. If not set, the usage meter isn't rendered
     */
    usage?: NSLimitsUsageMeter.Props;
    /**
     * Shows the "Cancel anytime" line under the actions. Pass an object to customize it, e.g. add a tooltip description
     * @default false
     */
    trustLine?: boolean | NSLimitsTrustLine.Props;

    seamlessPurchase?: NSSeamlessPurchaseNotice.Props;

    additionalLink?: { href: string; text: string };
    cards?: never;
  } & (
    {
      advancedSteps?: NSLimitsSteps.Props;
      advancedImage?: never;
      advancedCustom?: never;
    } | {
      advancedImage?: React.ReactNode;
      advancedSteps?: never;
      advancedCustom?: never;
    } | {
      advancedCustom?: React.ReactNode;
      advancedImage?: never;
      advancedSteps?: never;
    }
    );

  type InfoCards = NSLimitsActions.Cta & {
    cards: [NSLimitsTierCards.Card.InfoCard, NSLimitsTierCards.Card.InfoCard];
    /**
     * Shows the "Cancel anytime" line under the actions. Pass an object to customize it, e.g. add a tooltip description
     * @default false
     */
    trustLine?: boolean | NSLimitsTrustLine.Props;
    seamlessPurchase?: NSSeamlessPurchaseNotice.Props;
    additionalLink?: { href: string; text: string };
    usage?: never;
    features?: never;
    advancedSteps?: never;
    advancedImage?: never;
    advancedCustom?: never;
  };

  type ActionCards = Partial<Record<keyof NSLimitsActions.Cta, never>> & {
    cards: [NSLimitsTierCards.Card.ActionCard, NSLimitsTierCards.Card.ActionCard];
    seamlessPurchase?: never;
    trustLine?: never;
    additionalLink?: never;
    usage?: never;
    features?: never;
    advancedSteps?: never;
    advancedImage?: never;
    advancedCustom?: never;
  };

  type Props = NSModal.Props & WithI18nEnhanceProps & {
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
  } & (ListModal | InfoCards | ActionCards);

  type Component = Intergalactic.Component<'div', Props>;
}

export type { NSLimitsModal };
