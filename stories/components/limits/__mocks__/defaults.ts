import type { NSLimits } from '@semcore/limits';

import { type Args, ArgsHelper } from '../../../utils/ArgsHelper';

const locales = ['en', 'de', 'es', 'fr', 'it', 'ja', 'ko', 'nl', 'pt', 'sv', 'tr', 'vi', 'zh', 'pl', 'ru'];

export type DefaultLimitsProps = {
  title: string;
  description: string;
  headingLevel: NSLimits.HeadingLevel;
  locale: string;
};

class Defaults extends ArgsHelper<'', DefaultLimitsProps> {
  public override readonly defaultShow = true;

  protected extendedArgTypes(): Partial<Record<keyof Args<DefaultLimitsProps, ''>, any>> {
    return {
      _locale: { control: { type: 'select' }, options: locales },
    };
  }
}

export const defaults = new Defaults('', {
  title: 'Title',
  description: 'Description, refer to the UX Copy page for the guidelines',
  headingLevel: 3,
  locale: 'en',
  state: 'default',
});
