import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { I18nProvider } from '@semcore/core/lib/utils/enhances/WithI18n';
import { LimitsMFProvider } from '@semcore/limits-mf-provider';
import { extractUIName } from '@semcore/testing-utils/shared/extractUINameTree';
import { runDependencyCheckTests, runTranslationsCheckTest } from '@semcore/testing-utils/shared-tests';
import { cleanup, render } from '@semcore/testing-utils/testing-library';
import { afterEach, beforeEach, describe, expect, test, vi } from '@semcore/testing-utils/vitest';
import React from 'react';

import { getCounter, getFill, getFilledValue, getMeter, getRoot, ignoreMissingTranslations } from './helpers';
import { LimitsNotice, LimitsProvider, SeamlessPurchaseNotice } from '../src';
import { limitsMfProviderVersions } from '../src/components/Context/Context';
import UsageMeter from '../src/inner-components/UsageMeter/UsageMeter';

const translationsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/translations');

describe('limits Translations exports', () => {
  runTranslationsCheckTest('@semcore/limits');
});

describe('limits Dependency imports', () => {
  runDependencyCheckTests('limits');
});

describe('limits translations', () => {
  test('Verify every locale has all keys from en.json', () => {
    const en = JSON.parse(fs.readFileSync(path.join(translationsDir, 'en.json'), 'utf-8'));
    const locales = fs.readdirSync(translationsDir).filter((file) => file.endsWith('.json') && file !== 'en.json');

    expect(locales).toHaveLength(13);
    for (const file of locales) {
      const dictionary = JSON.parse(fs.readFileSync(path.join(translationsDir, file), 'utf-8'));
      expect(Object.keys(dictionary).sort(), file).toEqual(Object.keys(en).sort());
    }
  });
});

describe('UsageMeter', () => {
  beforeEach(ignoreMissingTranslations);
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  test('Verify data-ui-name', () => {
    const { container } = render(<UsageMeter value={10} feature='Audit' />);

    expect(extractUIName(container)).toMatchSnapshot();
  });

  describe('root props', () => {
    test('Verify ref points to the root element', () => {
      const ref = React.createRef<HTMLDivElement>();
      const { container } = render(<UsageMeter ref={ref} value={10} feature='Audit' />);

      expect(ref.current).toBe(getRoot(container));
    });

    test('Verify className, style, id and data-testid reach the root element', () => {
      const { container } = render(
        <UsageMeter
          value={10}
          feature='Audit'
          className='custom-class'
          style={{ marginTop: '10px' }}
          id='custom-id'
          data-testid='usage-meter'
        />,
      );
      const root = getRoot(container);

      expect(root.classList.contains('custom-class')).toBe(true);
      expect(root).toHaveStyle('margin-top: 10px');
      expect(root).toHaveAttribute('id', 'custom-id');
      expect(root).toHaveAttribute('data-testid', 'usage-meter');
    });
  });

  describe('value range', () => {
    test.each([
      { min: undefined, max: undefined, value: -1, valueNow: 0, fill: 0 },
      { min: undefined, max: undefined, value: 0, valueNow: 0, fill: 0 },
      { min: undefined, max: undefined, value: 1, valueNow: 1, fill: 1 },
      { min: undefined, max: undefined, value: 99, valueNow: 99, fill: 99 },
      { min: undefined, max: undefined, value: 100, valueNow: 100, fill: 100 },
      { min: undefined, max: undefined, value: 101, valueNow: 100, fill: 100 },
      { min: 50, max: 100, value: 49, valueNow: 50, fill: 50 },
      { min: 50, max: 100, value: 75, valueNow: 75, fill: 75 },
      { min: 0, max: 500, value: 125, valueNow: 125, fill: 25 },
      { min: 0, max: 1, value: 0.5, valueNow: 0.5, fill: 50 },
    ])('Verify value=$value with min=$min and max=$max', ({ min, max, value, valueNow, fill }) => {
      const { container } = render(<UsageMeter min={min} max={max} value={value} feature='Audit' />);
      const meter = getMeter(container);

      expect(meter).toHaveAttribute('aria-valuemin', String(min ?? 0));
      expect(meter).toHaveAttribute('aria-valuemax', String(max ?? 100));
      expect(meter).toHaveAttribute('aria-valuenow', String(valueNow));
      expect(getFilledValue(container)).toBeCloseTo(fill);
    });

    test.each([
      { value: -1, text: '0 of 100 used' },
      { value: 101, text: '100 of 100 used' },
    ])('Verify counter text is clamped for value=$value', ({ value, text }) => {
      const { container } = render(<UsageMeter value={value} feature='Audit' />);

      expect(getCounter(container).textContent).toBe(text);
    });
  });

  describe('accessibility', () => {
    test('Verify meter is labelled by the feature text', () => {
      const { container } = render(<UsageMeter value={10} feature='Audit' />);
      const labelId = getMeter(container).getAttribute('aria-labelledby');

      expect(labelId).toBeTruthy();
      expect(container.querySelector(`[id="${labelId}"]`)?.textContent).toBe('Audit');
    });

    test('Verify two meters on a page have different label ids', () => {
      const { container } = render(
        <>
          <UsageMeter value={10} feature='Audit' />
          <UsageMeter value={20} feature='Backlinks' />
        </>,
      );
      const meters = container.querySelectorAll('[role="meter"]');

      expect(meters).toHaveLength(2);
      expect(meters[0].getAttribute('aria-labelledby')).not.toBe(meters[1].getAttribute('aria-labelledby'));
    });

    test.each([
      { locale: 'pl', value: 33.5, max: 1000 },
    ] as const)('Verify aria-valuetext matches the visible counter for locale=$locale', ({ locale, value, max }) => {
      const { container } = render(<UsageMeter value={value} max={max} feature='Audit' />, { locale });

      expect(getMeter(container)).toHaveAttribute('aria-valuetext', getCounter(container).textContent!);
    });

    test('Verify visible header is hidden from screen readers', () => {
      const { container } = render(<UsageMeter value={10} feature='Audit' />);

      expect(getRoot(container).firstElementChild).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('state and theme', () => {
    test('Verify default state and theme match normal and default', () => {
      const { container: implicit } = render(<UsageMeter value={10} feature='Audit' />);
      const { container: explicit } = render(<UsageMeter value={10} feature='Audit' state='normal' theme='default' />);

      expect(getFill(implicit).className).toBe(getFill(explicit).className);
      expect(getRoot(implicit).className).toBe(getRoot(explicit).className);
    });

    test('Verify warning state and invert theme change the classes', () => {
      const { container: normal } = render(<UsageMeter value={10} feature='Audit' />);
      const { container: changed } = render(<UsageMeter value={10} feature='Audit' state='warning' theme='invert' />);

      expect(getFill(changed).className).not.toBe(getFill(normal).className);
      expect(getRoot(changed).className).not.toBe(getRoot(normal).className);
    });
  });

  describe('i18n', () => {
    test.each([
      { locale: 'en', value: 732, max: 1000 },
      { locale: 'pl', value: 33.5, max: 1000 },
    ] as const)('Verify numbers are formatted for locale=$locale with value=$value and max=$max', ({ locale, value, max }) => {
      const { container } = render(<UsageMeter value={value} max={max} feature='Audit' />, { locale });
      const text = getCounter(container).textContent!;
      const format = new Intl.NumberFormat(locale).format;

      expect(text).toContain(format(value));
      expect(text).toContain(format(max));
    });

    test('Verify "of" and "used" are translated for locale=de', () => {
      const { container } = render(<UsageMeter value={10} feature='Audit' />, { locale: 'de' });

      expect(getCounter(container).textContent).toBe('10 von 100 verbraucht');
    });
  });

  describe('updates', () => {
    test('Verify value changes update the text and aria, label id stays the same', () => {
      const { container, rerender } = render(<UsageMeter value={10} feature='Audit' />);
      const labelId = getMeter(container).getAttribute('aria-labelledby');

      for (const [value, valueNow] of [[100, 100], [150, 100]]) {
        rerender(<UsageMeter value={value} feature='Audit' />);

        expect(getMeter(container)).toHaveAttribute('aria-valuenow', String(valueNow));
        expect(getCounter(container).textContent).toBe(`${valueNow} of 100 used`);
        expect(getMeter(container)).toHaveAttribute('aria-valuetext', `${valueNow} of 100 used`);
        expect(getMeter(container)).toHaveAttribute('aria-labelledby', labelId!);
      }
    });
  });

  describe('without the indicator', () => {
    test('Verify only the counter text is rendered with hideMeterIndicator', () => {
      const { container } = render(<UsageMeter hideMeterIndicator value={732} max={1000} feature='pages' />);

      expect(container.textContent).toBe('732 of 1,000 pages used');
      expect(container.querySelector('[role="meter"]')).toBeNull();
    });
  });
});

describe('LimitsProvider', () => {
  beforeEach(ignoreMissingTranslations);
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  const purchase = { price: '$100', name: 'SuperApp' };
  /** Expected provider texts come from the provider itself, so the test does not repeat the dictionaries. */
  const providerTexts = (lang: 'en' | 'de' | 'fr') => new LimitsMFProvider(lang, { bold: (chunks: React.ReactNode[]) => chunks, link: (chunks: React.ReactNode[]) => chunks });
  /** getByText collapses whitespace in the DOM but not in a string matcher, and fr texts contain a non-breaking space. */
  const asShown = (text: unknown) => String(text).replace(/\s+/g, ' ');

  test('Verify the major version of the provider package is accepted by limits', () => {
    expect(limitsMfProviderVersions).toContain(LimitsMFProvider.version);
  });

  test('Verify a provider with another major version gives no texts and logs an error', () => {
    class OldProvider extends LimitsMFProvider<React.ReactNode> {
      static readonly version = LimitsMFProvider.version - 1;
    }
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { queryByText } = render(
      <LimitsProvider value={OldProvider}>
        <SeamlessPurchaseNotice {...purchase} />
      </LimitsProvider>,
    );

    expect(queryByText(String(providerTexts('en').spn.default.title(purchase)))).toBeNull();
    expect(consoleError).toHaveBeenCalledWith(expect.stringContaining(`The LimitsProvider version is [${OldProvider.version}]`));
  });

  test('Verify provider texts change language together with the I18nProvider', () => {
    const notice = (lang: 'en' | 'de') => (
      <I18nProvider value={lang}>
        <LimitsProvider value={LimitsMFProvider}>
          <LimitsNotice title='Title' description='Description' primaryCta={{ text: 'Buy', action: () => {} }} usage={{ value: 10, feature: 'Audit' }} trustLine />
        </LimitsProvider>
      </I18nProvider>
    );
    const { getByText, container, rerender } = render(notice('en'));

    expect(getByText(asShown(providerTexts('en').trustLine.cancelAnytime()))).toBeTruthy();
    expect(container.textContent).toContain('10 of 100');

    rerender(notice('de'));

    expect(getByText(asShown(providerTexts('de').trustLine.cancelAnytime()))).toBeTruthy();
    expect(container.textContent).toContain('10 von 100');
  });

  test('Verify two blocks with different I18nProvider show their own language', () => {
    const block = (lang: 'de' | 'fr') => (
      <I18nProvider value={lang}>
        <LimitsProvider value={LimitsMFProvider}>
          <SeamlessPurchaseNotice {...purchase} />
        </LimitsProvider>
      </I18nProvider>
    );
    const { getByText } = render(<>{block('de')}{block('fr')}</>);

    expect(getByText(asShown(providerTexts('de').spn.default.title(purchase)))).toBeTruthy();
    expect(getByText(asShown(providerTexts('fr').spn.default.title(purchase)))).toBeTruthy();
  });
});
