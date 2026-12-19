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

export const CUSTOM_PROCESSING_DESCRIPTION = 'Some custom text for processing';

class SeamlessPurchase extends ArgsHelper<'spn', SPNProps> {
  /**
   * `processingDescription` is turned from 'none' | 'custom' into the text here, not by Storybook `mapping`.
   * Browser tests render the example with `loadPage`, which passes args as they are and never applies `mapping`:
   * with `mapping` the component gets the string 'none' and shows "none" under "Your payment is being processed...".
   */
  public override getProps(args: Args<SPNProps, 'spn'>): SPNProps | undefined {
    const props = super.getProps(args);

    return props && {
      ...props,
      processingDescription: props.processingDescription === 'custom' ? CUSTOM_PROCESSING_DESCRIPTION : undefined,
    };
  }

  protected override extendedArgTypes(): Partial<Record<keyof Args<SPNProps, 'spn'>, any>> {
    return {
      spn_state: { control: { type: 'select' }, options: ['default', 'processing'] },
      // Rendered only in the processing state. `spn_state` itself is hidden while `spn__show` is off, so this hides too.
      spn_processingDescription: { control: { type: 'select' }, options: ['none', 'custom'], if: { arg: 'spn_state', eq: 'processing' } },
    };
  }
}

export const seamlessPurchase = new SeamlessPurchase('spn', defaults);
