import { createIntl, createIntlCache } from '@formatjs/intl';

import type { LocalizedMessages } from './translations/__intergalactic-dynamic-locales';
import { localizedMessages } from './translations/__intergalactic-dynamic-locales';
const messagesCache = createIntlCache();

export type Lang = keyof LocalizedMessages;

const LINKS = {
  support: 'https://www.semrush.com/kb/support/',
  taxCollectedKb: 'https://www.semrush.com/kb/251-taxes-collected',
};

export interface ILimitsProvider {
  changeLanguage: (lang: Lang) => void;
  getI18nText: (messageId: string, variables?: {}) => string;
  getLink: (key: keyof typeof LINKS) => string;
}

export class LimitsProvider implements ILimitsProvider {
  private readonly links = LINKS;

  private lang: Lang;
  private intl: ReturnType<typeof createIntl>;

  constructor(lang: Lang) {
    this.lang = lang;
    this.intl = createIntl({ locale: lang, messages: localizedMessages[lang] }, messagesCache);
  }

  public changeLanguage = (lang: Lang) => {
    if (this.lang !== lang) {
      this.lang = lang;
      this.intl = createIntl({ locale: lang, messages: localizedMessages[lang] }, messagesCache);
    }
  };

  public getI18nText = (messageId: string, variables?: {}) => {
    return this.intl.formatMessage({ id: messageId ?? '' }, variables);
  };

  public getLink = (key: keyof typeof LINKS) => {
    return this.links[key];
  };
}
