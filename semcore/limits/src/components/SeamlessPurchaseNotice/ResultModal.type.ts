import type { Intergalactic } from '@semcore/core';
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

  type Component = Intergalactic.Component<'div', Props>;
}

export type { NSSeamlessPurchaseNoticeResultModal };
