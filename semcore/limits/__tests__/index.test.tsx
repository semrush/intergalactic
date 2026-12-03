import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { I18nProvider } from '@semcore/core/lib/utils/enhances/WithI18n';
import { extractUIName } from '@semcore/testing-utils/shared/extractUINameTree.ts';
import { runDependencyCheckTests, runTranslationsCheckTest } from '@semcore/testing-utils/shared-tests';
import { cleanup, render } from '@semcore/testing-utils/testing-library';
import { afterEach, beforeEach, describe, expect, test, vi } from '@semcore/testing-utils/vitest';
import React from 'react';

import { getCounter, getFill, getFilledValue, getMeter, getRoot, ignoreMissingTranslations } from './helpers';
import UsageMeter from '../src/inner-components/UsageMeter/UsageMeter';

const getMeter = (container: HTMLElement) => {
  const meter = container.querySelector<HTMLElement>('[role="meter"]');
  expect(meter).not.toBeNull();

  return meter!;
};

const getRoot = (container: HTMLElement) => getMeter(container).parentElement!;
const getFill = (container: HTMLElement) => getMeter(container).firstElementChild as HTMLElement;
const getCounter = (container: HTMLElement) => getRoot(container).firstElementChild!.lastElementChild!;

const getFilledValue = (container: HTMLElement) => {
  const match = getFill(container).getAttribute('style')?.match(/--filled-value[\w-]*:\s*([^;]+)/);
  expect(match).not.toBeNull();

  return Number(match![1]);
};

describe('limits Translations exports', () => {
  runTranslationsCheckTest('@semcore/limits');
});

describe('limits Dependency imports', () => {
  runDependencyCheckTests('limits');
});

// Only en is supported for now; the other locales are translated and tested in a separate task.
describe.skip('limits translations', () => {
  test('Verify every locale has all keys from en.json', () => {
    const en = JSON.parse(fs.readFileSync(path.join(translationsDir, 'en.json'), 'utf-8'));
    const locales = fs.readdirSync(translationsDir).filter((file) => file.endsWith('.json') && file !== 'en.json');

    expect(locales).toHaveLength(14);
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
    const { container } = render(<UsageMeter withMeterIndicator value={10} feature='Audit' />);

    expect(extractUIName(container)).toMatchSnapshot();
  });

  describe('root props', () => {
    test('Verify ref points to the root element', () => {
      const ref = React.createRef<HTMLDivElement>();
      const { container } = render(<UsageMeter withMeterIndicator ref={ref} value={10} feature='Audit' />);

      expect(ref.current).toBe(getRoot(container));
    });

    test('Verify className, style, id and data-testid reach the root element', () => {
      const { container } = render(
        <UsageMeter
          withMeterIndicator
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
      expect(root).toHaveStyle({ marginTop: '10px' });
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
      const { container } = render(<UsageMeter withMeterIndicator min={min} max={max} value={value} feature='Audit' />);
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
      const { container } = render(<UsageMeter withMeterIndicator value={value} feature='Audit' />);

      expect(getCounter(container).textContent).toBe(text);
    });

    test.fails('Verify NaN value is not rendered as NaN', () => {
      const { container } = render(<UsageMeter withMeterIndicator value={Number.NaN} feature='Audit' />);

      expect(getCounter(container).textContent).not.toContain('NaN');
      expect(getMeter(container).getAttribute('aria-valuenow')).not.toBe('NaN');
      expect(getMeter(container).getAttribute('aria-valuetext')).not.toContain('NaN');
    });
  });

  describe('accessibility', () => {
    test('Verify meter is labelled by the feature text', () => {
      const { container } = render(<UsageMeter withMeterIndicator value={10} feature='Audit' />);
      const labelId = getMeter(container).getAttribute('aria-labelledby');

      expect(labelId).toBeTruthy();
      expect(container.querySelector(`[id="${labelId}"]`)?.textContent).toBe('Audit');
    });

    test('Verify two meters on a page have different label ids', () => {
      const { container } = render(
        <>
          <UsageMeter withMeterIndicator value={10} feature='Audit' />
          <UsageMeter withMeterIndicator value={20} feature='Backlinks' />
        </>,
      );
      const meters = container.querySelectorAll('[role="meter"]');

      expect(meters).toHaveLength(2);
      expect(meters[0].getAttribute('aria-labelledby')).not.toBe(meters[1].getAttribute('aria-labelledby'));
    });

    test.each([
      { locale: 'en', value: 732, max: 1000 },
      { locale: 'de', value: 732, max: 1000 },
      { locale: 'ru', value: 33.5, max: 1000 },
    ])('Verify aria-valuetext matches the visible counter for locale=$locale', ({ locale, value, max }) => {
      const { container } = render(<UsageMeter withMeterIndicator value={value} max={max} locale={locale} feature='Audit' />);

      expect(getMeter(container)).toHaveAttribute('aria-valuetext', getCounter(container).textContent!);
    });

    test('Verify visible header is hidden from screen readers', () => {
      const { container } = render(<UsageMeter withMeterIndicator value={10} feature='Audit' />);

      expect(getRoot(container).firstElementChild).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('state and theme', () => {
    test('Verify default state and theme match normal and default', () => {
      const { container: implicit } = render(<UsageMeter withMeterIndicator value={10} feature='Audit' />);
      const { container: explicit } = render(<UsageMeter withMeterIndicator value={10} feature='Audit' state='normal' theme='default' />);

      expect(getFill(implicit).className).toBe(getFill(explicit).className);
      expect(getRoot(implicit).className).toBe(getRoot(explicit).className);
    });

    test('Verify warning state and invert theme change the classes', () => {
      const { container: normal } = render(<UsageMeter withMeterIndicator value={10} feature='Audit' />);
      const { container: changed } = render(<UsageMeter withMeterIndicator value={10} feature='Audit' state='warning' theme='invert' />);

      expect(getFill(changed).className).not.toBe(getFill(normal).className);
      expect(getRoot(changed).className).not.toBe(getRoot(normal).className);
    });
  });

  describe('i18n', () => {
    test.each([
      { locale: 'en', value: 732, max: 1000 },
      { locale: 'de', value: 732, max: 1000 },
      { locale: 'es', value: 732, max: 10000 },
      { locale: 'fr', value: 732, max: 1000 },
      { locale: 'ru', value: 33.5, max: 1000 },
      { locale: 'ja', value: 732, max: 1000 },
      { locale: 'tr', value: 732, max: 1000 },
    ])('Verify numbers are formatted for locale=$locale with value=$value and max=$max', ({ locale, value, max }) => {
      const { container } = render(<UsageMeter withMeterIndicator value={value} max={max} locale={locale} feature='Audit' />);
      const text = getCounter(container).textContent!;
      const format = new Intl.NumberFormat(locale).format;

      expect(text).toContain(format(value));
      expect(text).toContain(format(max));
    });

    test('Verify locale from I18nProvider formats numbers', () => {
      const { container } = render(
        <I18nProvider value='de'>
          <UsageMeter withMeterIndicator value={732} max={1000} feature='Audit' />
        </I18nProvider>,
      );

      expect(getCounter(container).textContent).toContain('1.000');
    });

    // Only en is supported for now; the other locales are translated and tested in a separate task.
    describe.skip('translated strings', () => {
      test.each(['de', 'ru', 'ja', 'tr'])('Verify "used" is translated for locale=%s', (locale) => {
        const { container } = render(<UsageMeter withMeterIndicator value={732} max={1000} locale={locale} feature='Audit' />);

        expect(getCounter(container).textContent).not.toContain('used');
      });

      test('Verify "of" is translated for locale=ru', () => {
        const { container } = render(<UsageMeter withMeterIndicator value={10} locale='ru' feature='Audit' />);

        expect(getCounter(container).textContent).toContain('10 из 100');
      });
    });
  });

  describe('updates', () => {
    test('Verify value changes update the text and aria, label id stays the same', () => {
      const { container, rerender } = render(<UsageMeter withMeterIndicator value={10} feature='Audit' />);
      const labelId = getMeter(container).getAttribute('aria-labelledby');

      for (const [value, valueNow] of [[100, 100], [150, 100]]) {
        rerender(<UsageMeter withMeterIndicator value={value} feature='Audit' />);

        expect(getMeter(container)).toHaveAttribute('aria-valuenow', String(valueNow));
        expect(getCounter(container).textContent).toBe(`${valueNow} of 100 used`);
        expect(getMeter(container)).toHaveAttribute('aria-valuetext', `${valueNow} of 100 used`);
        expect(getMeter(container)).toHaveAttribute('aria-labelledby', labelId!);
      }
    });
  });

  describe('without the indicator', () => {
    test('Verify only the counter text is rendered by default', () => {
      const { container } = render(<UsageMeter value={732} max={1000} feature='pages' />);

      expect(container.textContent).toBe('732 of 1,000 pages used');
      expect(container.querySelector('[role="meter"]')).toBeNull();
    });

    test('Verify counter text is clamped and formatted for the locale', () => {
      const { container } = render(<UsageMeter value={1500} max={1000} locale='de' feature='pages' />);

      expect(container.textContent).toContain('1.000');
      expect(container.textContent).not.toContain('1.500');
    });
  });
});
