import type { Intergalactic } from '@semcore/core';
import type { NSModal } from '@semcore/modal';

declare namespace NSLimitsModal {

  type Props = NSModal.Props & {
    advanced?: React.ReactNode;
  };

  type Component = Intergalactic.Component<'div', Props>;
}

export type { NSLimitsModal };
