import type { NSLimits } from '@semcore/limits';

import type { Args } from '../../../utils/ArgsHelper';
import { ArgsHelper } from '../../../utils/ArgsHelper';

type TrustLineProps = {
  description: string;
};

const defaults = {
  description: 'no description',
};

class TrustLine extends ArgsHelper<'trustLine', TrustLineProps, NSLimits.Overlay.Props['trustLine']> {
  public override readonly defaultShow = true;

  public override getProps(args: Args<TrustLineProps, 'trustLine'>): NSLimits.Overlay.Props['trustLine'] | undefined {
    if (!args.trustLine__show) {
      return undefined;
    } else if (args.trustLine_description === defaults.description) {
      return true;
    } else {
      return { description: 'Some description text' };
    }
  }

  protected override extendedArgTypes(): Partial<Record<keyof Args<TrustLineProps, 'trustLine'>, any>> {
    return {
      trustLine_description: { control: { type: 'select' }, options: [defaults.description, 'with description'] },
    };
  }
}

export const trustLine = new TrustLine('trustLine', defaults);
