import type { NSFlex } from '@semcore/base-components';
import type { Intergalactic } from '@semcore/core';

import type { NSLimitsActions } from '../../../inner-components/Actions/Actions.type';
import type { NSLimitsTrustLine } from '../../../inner-components/TrustLine/TrustLine.type';
import type { NSSeamlessPurchaseNotice } from '../../SeamlessPurchaseNotice/SeamlessPurchaseNotice.type';

declare namespace NSLimitsDropdownNotice {
    type Props = NSFlex.Props & {
      /**
       * Notice title.
       */
      title?: React.ReactNode;
      /**
       * Notice description.
       */
      description: React.ReactNode;
      /**
       * Main call to action, usually a primary button.
       */
      primaryCta: NSLimitsActions.BaseCta;
      /**
       * Secondary call to action, usually a link or secondary button.
       */
      secondaryCta?: NSLimitsActions.BaseCta;
      /**
       * Shows the "Cancel anytime" trust line under the actions. Pass an object to add a tooltip with details.
       */
      trustLine?: boolean | NSLimitsTrustLine.Props;
      /**
       * Locale for the built-in texts.
       */
      locale?: string;
      /**
       * Props of seamless purchase notice. If not set, the seamless purchase notice isn't rendered
       */
      seamlessPurchase?: NSSeamlessPurchaseNotice.Props;
    };

    type Component = Intergalactic.Component<'div', Props>;
}

export type { NSLimitsDropdownNotice };
