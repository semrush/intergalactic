import type { Intergalactic } from '@semcore/core';

import type { NSLimitsContent } from '../../inner-components/Content/Content.type';

declare namespace NSLimitsOverlay {

  type Props = NSLimitsContent.Props;

  type Component = Intergalactic.Component<'div', Props>;
}

export type { NSLimitsOverlay };
