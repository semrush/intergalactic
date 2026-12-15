import type { NSLimits } from '@semcore/limits';

import type { Args } from '../../../utils/ArgsHelper';
import { ArgsHelper } from '../../../utils/ArgsHelper';

type TrustLineProps = {
  description: boolean;
};

const defaults: TrustLineProps = {
  description: false,
};

class TrustLine extends ArgsHelper<'trustLine', TrustLineProps, NSLimits.Overlay.Props['trustLine']> {
  public override getProps(args: Args<TrustLineProps, 'trustLine'>): NSLimits.Overlay.Props['trustLine'] | undefined {
    if (!args.trustLine__show) {
      return undefined;
    }

    return args.trustLine_description ? { description: 'Some description text' } : true;
  }

  protected override extendedArgTypes(): Partial<Record<keyof Args<TrustLineProps, 'trustLine'>, any>> {
    return {
      trustLine__show: { name: 'trustLine («Cancel anytime»)' },
      trustLine_description: {
        name: 'tooltip trigger (i)',
        description: 'The info icon with a tooltip next to «Cancel anytime» (`trustLine={{ description }}`)',
      },
    };
  }
}

export const trustLine = new TrustLine('trustLine', defaults);
