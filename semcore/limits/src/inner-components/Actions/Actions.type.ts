import type { NSBox, NSFlex } from '@semcore/base-components';
import type { NSButton } from '@semcore/button';
import type { Intergalactic } from '@semcore/core';

declare namespace NSLimitsActions {
  /**
   * Type for any call to action.
   */
  type BaseCta = {
    text: string;
    action: (event: React.SyntheticEvent) => void;
    href?: never;
    viewType?: never;
    disabled?: boolean;
  } | {
    text: string;
    href: string;
    viewType?: 'button' | 'link';
    action?: never;
    disabled?: boolean;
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
  };

  type Props = Partial<Cta> & {
    /**
     * Size of button
     */
    size: NSButton.Size;
    /**
     * Flag for disable primary CTA if there is no LimitsMFProvider in context.
     */
    withSeamlessPurchase: boolean;
    /**
     * html-id of the TrustLine to announce it as aria-describedby.
     */
    trustLineId: string;
  };

  type Component = Intergalactic.Component<'div', Props & NSFlex.Props>;

  namespace Action {
    type Props = BaseCta & NSBox.Props & {
      size: NSButton.Size;
      use: NSButton.Use;
    };

    type Component = Intergalactic.Component<'button' | 'a', Props>;
  }
}

export type { NSLimitsActions };
