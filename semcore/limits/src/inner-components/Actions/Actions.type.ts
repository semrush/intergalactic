import type { NSBox } from '@semcore/base-components';
import type { NSButton } from '@semcore/button';
import type { Intergalactic } from '@semcore/core';

import type { NSLimitsTrustLine } from '../TrustLine/TrustLine.type';

declare namespace NSLimitsActions {
  /**
   * Type for any call to action.
   */
  type BaseCta = {
    text: string;
    action: (event: React.SyntheticEvent) => void;
    href?: never;
    viewType?: never;
  } | {
    text: string;
    href: string;
    viewType?: 'button' | 'link';
    action?: never;
  };

  type Cta = {
    /**
     * Main call to action, usually a primary button.
     */
    primaryCta: BaseCta;
    /**
     * Secondary call to action, usually a link or secondary button.
     */
    secondaryCta: BaseCta;

    /**
     * Shows the "Cancel anytime" line under the actions. Pass an object to customize it, e.g. add a tooltip description
     * @default false
     */
    trustLine?: boolean | NSLimitsTrustLine.Props;
  };

  type Props = Partial<Cta> & {
    size: NSButton.Size;
  };

  type Component = Intergalactic.Component<'div', Props>;

  type ActionComponent = Intergalactic.Component<'button' | 'a', BaseCta & NSBox.Props & { size: NSButton.Size; use: NSButton.Use }>;
}

export type { NSLimitsActions };
