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
  };

  type Props = Partial<Cta>;

  type Component = Intergalactic.Component<'div', Props>;
}

export type { NSLimitsActions };
