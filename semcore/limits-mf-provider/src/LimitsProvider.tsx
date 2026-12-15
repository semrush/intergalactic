import { createIntl, createIntlCache } from '@formatjs/intl';
import Link from '@semcore/ui/link';
import React from 'react';

import type { SeamlessPurchaseTexts } from './SeamlessPurchaseNotice';
import { createSpn } from './SeamlessPurchaseNotice';
import type { SeamlessPurchaseResultTexts } from './SeamlessPurchaseResult';
import { createSpnResult } from './SeamlessPurchaseResult';
import type { LocalizedMessages } from './translations/__intergalactic-dynamic-locales';
import { localizedMessages } from './translations/__intergalactic-dynamic-locales';
import type { TrustLineTexts } from './TrustLine';
import { createTrustLine } from './TrustLine';
const messagesCache = createIntlCache();

export type Lang = keyof LocalizedMessages;

const LINKS = {
  support: 'https://www.semrush.com/kb/support/',
  taxCollectedKb: 'https://www.semrush.com/kb/251-taxes-collected',
};

export interface ILimitsProvider {
  changeLanguage(lang: Lang): void;

  readonly spn: SeamlessPurchaseTexts;
  readonly spnResult: SeamlessPurchaseResultTexts;
  readonly trustLine: TrustLineTexts;
}

export class LimitsProvider implements ILimitsProvider {
  private readonly links = LINKS;

  private lang: Lang;
  private intl: ReturnType<typeof createIntl<React.ReactNode>>;

  public readonly spn: SeamlessPurchaseTexts;
  public readonly spnResult: SeamlessPurchaseResultTexts;
  public readonly trustLine: TrustLineTexts;

  constructor(lang: Lang) {
    this.lang = lang;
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

  private registerFormatters(): Record<string, (chunks: React.ReactNode[]) => React.ReactNode> {
    return {
      b: (chunks: React.ReactNode[]) => (
        <b>{chunks}</b>
      ),

      taxLink: (chunks: React.ReactNode[]) => (
        <Link href={this.getLink('taxCollectedKb')} target='_blank'>
          {chunks}
        </Link>
      ),
    };
  }
}
