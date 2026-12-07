import type { NSLimits } from '@semcore/limits';

import type { Args } from '../../../utils/ArgsHelper';
import { ArgsHelper } from '../../../utils/ArgsHelper';

type UsageProps = NSLimits.Overlay.Props['usage'];

const defaults = {
  min: 0,
  max: 300,
  value: 270,
  feature: 'Usage feature',
  state: 'warning' as const,
};

class Usage extends ArgsHelper<'usage', UsageProps> {
  public override readonly defaultShow = true;

  protected override extendedArgTypes(): Partial<Record<keyof Args<UsageProps, 'usage'>, any>> {
    return {
      usage_state: { control: { type: 'select' }, options: ['normal', 'warning'] },
    };
  }
}

export const usage = new Usage('usage', defaults);
