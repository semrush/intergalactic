import { createIntl, createIntlCache } from '@formatjs/intl';

import { version as packageVersion } from '../package.json';
import type { SeamlessPurchaseTexts } from './SeamlessPurchaseNotice';
import { createSpn } from './SeamlessPurchaseNotice';
import type { SeamlessPurchaseResultTexts } from './SeamlessPurchaseResult';
import { createSpnResult } from './SeamlessPurchaseResult';
import type { LocalizedMessages } from './translations/__intergalactic-dynamic-locales';
import { localizedMessages } from './translations/__intergalactic-dynamic-locales';
import type { TrustLineTexts } from './TrustLine';
import { createTrustLine } from './TrustLine';

export interface LimitsRenderer<T> {
  bold(children: Array<string | T>): T;
  link(children: Array<string | T>, props: { href: string; target?: string }): T;
}

export type Lang = keyof LocalizedMessages;

const messagesCache = createIntlCache();

const LINKS = {
  support: 'https://www.semrush.com/kb/support/',
  taxCollectedKb: 'https://www.semrush.com/kb/251-taxes-collected',
};

export interface ILimitsMFProvider {
  changeLanguage(lang: Lang): void;
  getLink(key: keyof typeof LINKS): string;

  readonly spn: SeamlessPurchaseTexts;
  readonly spnResult: SeamlessPurchaseResultTexts;
  readonly trustLine: TrustLineTexts;
}

export interface LimitsProviderCtor<T> {
  readonly version: number;
  new (lang: Lang, renderer: LimitsRenderer<T>): ILimitsMFProvider;
}

export class LimitsMFProvider<T> implements ILimitsMFProvider {
  private readonly links = LINKS;

  private readonly renderer: LimitsRenderer<T>;
  private lang: Lang;
  private intl: ReturnType<typeof createIntl<T>>;

  public readonly spn: SeamlessPurchaseTexts;
  public readonly spnResult: SeamlessPurchaseResultTexts;
  public readonly trustLine: TrustLineTexts;

  /**
   * Major version of LimitsMFProvider
   */
  public static readonly version = typeof __LIMITS_MF_PROVIDER_VERSION__ !== 'undefined'
    ? __LIMITS_MF_PROVIDER_VERSION__
    : Number(packageVersion.split('.')[0]);

  constructor(lang: Lang, renderer: LimitsRenderer<T>) {
    this.lang = lang;
    this.renderer = renderer;
    this.intl = createIntl({ locale: lang, messages: localizedMessages[lang], defaultRichTextElements: this.registerFormatters() }, messagesCache);
    this.spn = createSpn(this.getI18nText);
    this.spnResult = createSpnResult(this.getI18nText);
    this.trustLine = createTrustLine(this.getI18nText);
  }

  public changeLanguage = (lang: Lang) => {
    if (this.lang !== lang) {
      this.lang = lang;
      this.intl = createIntl({ locale: lang, messages: localizedMessages[lang], defaultRichTextElements: this.registerFormatters() }, messagesCache);
    }
  };

  public getLink = (key: keyof typeof LINKS) => {
    return this.links[key];
  };

  private getI18nText = (messageId: string, variables?: {}) => {
    return this.intl.formatMessage({ id: messageId ?? '' }, variables);
  };

  private registerFormatters(): Record<string, (chunks: Array<string | T>) => T> {
    return {
      b: (chunks) => {
        return this.renderer.bold(chunks);
      },

      taxLink: (chunks) => {
        return this.renderer.link(chunks, { href: this.getLink('taxCollectedKb'), target: '_blank' });
      },
    };
  }
}
