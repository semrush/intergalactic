import type { Intergalactic } from '@semcore/core';
import type { WithI18nEnhanceProps } from '@semcore/core/lib/utils/enhances/i18nEnhance';

import type { NSSeamlessPurchaseNoticeResultModal } from './ResultModal.type';

declare namespace NSSeamlessPurchaseNotice {

  type Props = WithI18nEnhanceProps & {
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

  type Component = Intergalactic.Component<'div', Props> & {
    ResultModal: NSSeamlessPurchaseNoticeResultModal.Component;
  };
}

export type { NSSeamlessPurchaseNotice };
