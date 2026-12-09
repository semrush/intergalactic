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
  theme: 'default' as const,
};

class Usage extends ArgsHelper<'usage', UsageProps> {
  protected override extendedArgTypes(): Partial<Record<keyof Args<UsageProps, 'usage'>, any>> {
    return {
      usage_state: { control: { type: 'select' }, options: ['normal', 'warning'] },
      usage_theme: { control: { type: 'select' }, options: ['default', 'invert'], description: 'Use `invert` on dark backgrounds' },
    };
  }
}

/** DropdownContent: the meter is chosen by `usageVariant`, so the group has no toggle. Notice, Overlay and Modal keep it optional. */
class RequiredUsage extends Usage {
  public override readonly defaultShow = true;
}

export const usage = new Usage('usage', defaults);
export const usageRequired = new RequiredUsage('usage', defaults);
