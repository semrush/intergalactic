import type { Intergalactic } from '@semcore/core';

import type { NextHeadingLevel } from '../../utils';

declare namespace NSLimitsSteps {
    type Props = {
      title: string;
      headingLevel: NextHeadingLevel;
      current: [string, string];
      selected: [string, string];
      normal: [string, string];
    };

    type Component = Intergalactic.Component<'div', Props>;

    namespace Item {
      type Props = {
        title: string;
        description: string;
        animated?: true;
        secondary?: true;
      };
    }
}

export type { NSLimitsSteps };
