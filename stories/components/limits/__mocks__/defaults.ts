import type { NSLimits } from '@semcore/limits';

import { ArgsHelper } from '../../../utils/ArgsHelper';

export type DefaultLimitsProps = {
  title: string;
  description: string;
  headingLevel: NSLimits.HeadingLevel;
  withLimitsProvider: boolean;
};

class Defaults extends ArgsHelper<'', DefaultLimitsProps> {
  public override readonly defaultShow = true;
}

export const defaults = new Defaults('', {
  title: 'Title',
  description: 'Description, refer to the UX Copy page for the guidelines',
  headingLevel: 3,
  withLimitsProvider: true,
});
