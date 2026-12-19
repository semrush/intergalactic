import { createIntl } from '@formatjs/intl';
import { describe, expect, test } from '@semcore/testing-utils/vitest';

import type { Lang } from '../src';
import { LimitsMFProvider } from '../src';
import { localizedMessages } from '../src/translations/__intergalactic-dynamic-locales';

const langs = Object.keys(localizedMessages) as Lang[];

/** Variables and rich text tags are rendered as markers, so the output of each language can be compared with en. */
const values = { price: '$123', name: 'SuperApp', b: (chunks: string[]) => `<b>${chunks.join('')}</b>`, taxLink: (chunks: string[]) => `<a>${chunks.join('')}</a>` };
const markers = (text: string) => ({ price: text.includes(values.price), name: text.includes(values.name), b: text.includes('<b>'), link: text.includes('<a>') });

/** formatjs errors are collected instead of logged: a missing variable or an unknown tag is a test failure. */
const formatter = (lang: Lang, errors: string[]) => {
  const intl = createIntl({ locale: lang, messages: localizedMessages[lang], onError: (error) => errors.push(error.message.split('\n')[0]) });

  return (id: string) => {
    const text = intl.formatMessage({ id }, values);

    return Array.isArray(text) ? text.join('') : String(text);
  };
};

describe('LimitsMFProvider', () => {
  test('Verify the provider has 14 languages', () => {
    expect(langs).toHaveLength(14);
  });

  /** A missing key, a broken variable or a broken tag in one language shows a key or raw text on the screen. */
  test.each(langs)('Verify every message of lang=%s is formatted like en', (lang) => {
    const errors: string[] = [];
    const format = formatter(lang, errors);
    const formatEn = formatter('en', errors);

    expect(Object.keys(localizedMessages[lang]).sort()).toEqual(Object.keys(localizedMessages.en).sort());
    for (const id of Object.keys(localizedMessages.en)) {
      const text = format(id);

      expect(text.trim(), id).not.toBe('');
      expect(text, id).not.toMatch(/[{}]/);
      expect(markers(text), id).toEqual(markers(formatEn(id)));
    }
    expect(errors).toEqual([]);
  });

  test('Verify changeLanguage switches the texts of the same provider', () => {
    const renderer = { bold: (chunks: unknown[]) => chunks, link: (chunks: unknown[]) => chunks };
    const provider = new LimitsMFProvider('en', renderer);
    const en = provider.trustLine.cancelAnytime();
    const de = new LimitsMFProvider('de', renderer).trustLine.cancelAnytime();

    expect(de).not.toBe(en);
    provider.changeLanguage('de');
    expect(provider.trustLine.cancelAnytime()).toBe(de);
  });
});
