import type { NSLimits } from '@semcore/limits';

import type { Args } from '../../../utils/ArgsHelper';
import { ArgsHelper } from '../../../utils/ArgsHelper';

type SPNProps = NSLimits.SeamlessPurchaseNotice.Props;

const defaults: SPNProps = {
  price: '100$',
  name: 'The BEST product',
  state: 'default',
  processingDescription: 'none',
  hideDescriptionTooltip: true,
};

class SeamlessPurchase extends ArgsHelper<'spn', SPNProps> {
  public override readonly defaultShow = true;

  protected override extendedArgTypes(): Partial<Record<keyof Args<SPNProps, 'spn'>, any>> {
    return {
      spn_state: { control: { type: 'select' }, options: ['default', 'processing'] },
      spn_processingDescription: { control: { type: 'select' }, options: ['none', 'custom'], mapping: { none: undefined, custom: 'Some custom text for processing' } },
    };
  }
}

export const seamlessPurchase = new SeamlessPurchase('spn', defaults);
