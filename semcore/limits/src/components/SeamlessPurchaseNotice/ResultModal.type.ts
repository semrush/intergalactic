import type { Intergalactic } from '@semcore/core';
import type { LimitsProvider } from '@semcore/limits-mf-provider';
import type { NSModal } from '@semcore/modal';

declare namespace NSSeamlessPurchaseNoticeResultModal {

  type Props = NSModal.Props & ({
    state: 'success';
    title: React.ReactNode;
    description: React.ReactNode;
    ctaAction: (event: React.SyntheticEvent<HTMLButtonElement>) => void;
    supportLink?: never;
  } | {
    state: 'error';
    ctaAction: (event: React.SyntheticEvent<HTMLButtonElement>) => void;
    supportLink?: string;
    title?: never;
    description?: never;
  });

  /**
   * Provider for limits. Use it from `sm2.getModule('LimitsProvider')`
   */
  type Context = LimitsProvider<React.ReactNode> | undefined;

  type Component = Intergalactic.Component<'div', Props, Context>;
}

export type { NSSeamlessPurchaseNoticeResultModal };
