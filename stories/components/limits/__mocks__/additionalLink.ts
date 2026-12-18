import type { NSLimits } from '@semcore/limits';

import type { Args } from '../../../utils/ArgsHelper';
import { ArgsHelper } from '../../../utils/ArgsHelper';

type AdditionalLinkProps = NonNullable<NSLimits.Modal.Props['additionalLink']>;

const defaults: AdditionalLinkProps = {
  href: '#',
  text: 'Manage your subscription',
};

class AdditionalLink extends ArgsHelper<'additionalLink', AdditionalLinkProps> {
  protected override extendedArgTypes(): Partial<Record<keyof Args<AdditionalLinkProps, 'additionalLink'>, any>> {
    return {
      additionalLink__show: { name: 'additionalLink («Manage your subscription»)' },
    };
  }
}

export const additionalLink = new AdditionalLink('additionalLink', defaults);
