import type { Intergalactic } from '@semcore/core';
import type { LimitsProvider } from '@semcore/limits-mf-provider';

import type { NSSeamlessPurchaseNoticeResultModal } from './ResultModal.type';

declare namespace NSSeamlessPurchaseNotice {

  type Props = {
    /**
     * The price of product/addon.
     */
    price: string;
    /**
     * The name of product/addon.
     */
    name: string;
    /**
     * State of component.
     *
     * @default default
     */
    state?: 'default' | 'processing';
    /**
     * Text description for the processing state.
     */
    processingDescription?: React.ReactNode;
    /**
     * Flag to hide info icon with description about prices.
     *
     * @default undefined
     */
    hideDescriptionTooltip?: true;
  };

  type DefaultProps = {
    state: 'default';
  };

  /**
   * Provider for limits. Use it from `sm2.getModule('LimitsProvider')`
   */
  type Context = LimitsProvider<React.ReactNode> | undefined;

  type Component = Intergalactic.Component<'div', Props, Context> & {
    ResultModal: NSSeamlessPurchaseNoticeResultModal.Component;
  };
}

export type { NSSeamlessPurchaseNotice };
