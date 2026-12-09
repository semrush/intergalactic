import { HeadingLevel } from '@semcore/limits';

import { type Args, ArgsHelper } from '../../../utils/ArgsHelper';

export const locales = ['en', 'de', 'es', 'fr', 'it', 'ja', 'ko', 'nl', 'pt', 'sv', 'tr', 'vi', 'zh', 'pl', 'ru'];

type DefaultProps = {
  title: string;
  description: string;
  headingLevel: number;
  locale: string;
  state: 'default' | 'processing';
};

class Defaults extends ArgsHelper<'', DefaultProps> {
  public override readonly defaultShow = true;

  protected extendedArgTypes(): Partial<Record<keyof Args<DefaultProps, ''>, any>> {
    return {
      _locale: { control: { type: 'select' }, options: locales },
      _state: { control: { type: 'select' }, options: ['default', 'processing'] },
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
