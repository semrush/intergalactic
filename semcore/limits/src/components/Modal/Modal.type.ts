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
    /**
     * Additional link in footer
     */
    additionalLink?: { href: string; text: string };
  };

  type ListModal = Footer & {
    /**
     * Props of the usage meter shown above the title. If not set, the usage meter isn't rendered
     */
    usage?: NSLimitsUsageMeter.Props;
    /**
     * List of features
     */
    features: NSLimitsTierCards.Item.Props[];
    cards?: never;
  } & (
    {
      /**
       * List of advanced steps
       */
      advancedSteps?: NSLimitsSteps.Props;
      advancedImage?: never;
      advancedCustom?: never;
    } | {
      /**
       * Image or video
       */
      advancedImage?: React.ReactNode;
      advancedSteps?: never;
      advancedCustom?: never;
    } | {
      /**
       * Some custom text or picture
       */
      advancedCustom?: React.ReactNode;
      advancedImage?: never;
      advancedSteps?: never;
    }
    );

  type InfoCards = Footer & {
    /**
     * Cards with tier name, price and list of features
     */
    cards: [NSLimitsTierCards.Card.InfoCard, NSLimitsTierCards.Card.InfoCard];
    usage?: never;
    features?: never;
    advancedSteps?: never;
    advancedImage?: never;
    advancedCustom?: never;
  };

  type ActionCards = Partial<Record<keyof Footer, never>> & {
    /**
     * Cards with tier name, price and list of features
     */
    cards: [NSLimitsTierCards.Card.ActionCard, NSLimitsTierCards.Card.ActionCard];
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
  } & (ListModal | InfoCards | ActionCards);

  type Component = Intergalactic.Component<'div', Props>;
}

export type { NSLimitsModal };
