import { I18nProvider } from '@semcore/core/lib/utils/enhances/WithI18n';
import { LimitsProvider as LimitsTexts } from '@semcore/limits-mf-provider';
import { extractUIName } from '@semcore/testing-utils/shared/extractUINameTree.ts';
import { cleanup, fireEvent, render as baseRender } from '@semcore/testing-utils/testing-library';
import { afterEach, beforeEach, describe, expect, test, vi } from '@semcore/testing-utils/vitest';
import React from 'react';

import { ignoreMissingTranslations, render } from './helpers';
import { LimitsProvider, SeamlessPurchaseNotice } from '../src';

const purchaseProps = { price: '$100', name: 'SuperApp' };
const PRICE_TITLE = 'Today’s charge: $100 (incl. tax)';
const DESCRIPTION = 'By clicking the button, you agree to add SuperApp to your subscription for $100.';
const PROCESSING_TITLE = 'Your payment is being processed...';
const PROCESSING_DESCRIPTION = 'This process usually takes 15-45 seconds to complete. Please do not close the window before.';

/**
 * Decision table: state × hideDescriptionTooltip, one rule per distinct outcome.
 * In the processing state the flag is ignored: one rule with the flag set is enough.
 */
const decisionTable = [
  { state: 'default', hideDescriptionTooltip: undefined, priceTitle: true, infoButton: true },
  { state: 'default', hideDescriptionTooltip: true, priceTitle: true, infoButton: false },
  { state: 'processing', hideDescriptionTooltip: true, priceTitle: false, infoButton: false },
] as const;

const getRoot = (container: HTMLElement) => container.firstElementChild as HTMLElement;
/** The processing description holds a <b> chunk, so its text is read from the whole paragraph. */
const getDescription = (container: HTMLElement) => getRoot(container).lastElementChild as HTMLElement;

describe('SeamlessPurchaseNotice', () => {
  beforeEach(ignoreMissingTranslations);
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  test('Verify data-ui-name', () => {
    const { container } = render(<SeamlessPurchaseNotice {...purchaseProps} />);

    expect(extractUIName(container)).toMatchSnapshot();
  });

  test('Verify ref, className, style, id and data-testid reach the root element', () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(
      <SeamlessPurchaseNotice
        {...purchaseProps}
        ref={ref}
        className='custom-class'
        style={{ marginTop: '10px' }}
        id='custom-id'
        data-testid='purchase'
      />,
    );
    const root = getRoot(container);

    expect(ref.current).toBe(root);
    expect(root.classList.contains('custom-class')).toBe(true);
    expect(root).toHaveStyle('margin-top: 10px');
    expect(root).toHaveAttribute('id', 'custom-id');
    expect(root).toHaveAttribute('data-testid', 'purchase');
  });

  decisionTable.forEach(({ state, hideDescriptionTooltip, priceTitle, infoButton }) => {
    test(`Verify elements for state=${state}, hideDescriptionTooltip=${hideDescriptionTooltip}`, () => {
      const { queryByText, queryByRole } = render(
        <SeamlessPurchaseNotice
          {...purchaseProps}
          state={state}
          hideDescriptionTooltip={hideDescriptionTooltip}
        />,
      );

      expect(queryByText(PRICE_TITLE) !== null).toBe(priceTitle);
      expect(queryByRole('button', { name: 'How today’s charge is calculated' }) !== null).toBe(infoButton);
      expect(queryByText(PROCESSING_TITLE) !== null).toBe(state === 'processing');
      expect(queryByText(DESCRIPTION) !== null).toBe(state === 'default');
    });
  });

  test('Verify processing state shows the default or the custom description', () => {
    const { container, unmount } = render(<SeamlessPurchaseNotice {...purchaseProps} state='processing' />);

    expect(getDescription(container).textContent).toBe(PROCESSING_DESCRIPTION);
    unmount();

    const custom = render(<SeamlessPurchaseNotice {...purchaseProps} state='processing' processingDescription='Usually takes a minute' />);

    expect(getDescription(custom.container).textContent).toBe('Usually takes a minute');
  });

  test('Verify the name prop is not rendered as a DOM attribute in both states', () => {
    const { container, unmount } = render(<SeamlessPurchaseNotice {...purchaseProps} />);

    expect(getRoot(container).hasAttribute('name')).toBe(false);
    unmount();

    const processing = render(<SeamlessPurchaseNotice {...purchaseProps} state='processing' />);

    expect(getRoot(processing.container).hasAttribute('name')).toBe(false);
  });

  describe('texts provider', () => {
    const renderWithTexts = (locale: string, texts: typeof LimitsTexts | undefined) => (
      <I18nProvider value={locale}>
        <LimitsProvider value={texts}>
          <SeamlessPurchaseNotice {...purchaseProps} />
        </LimitsProvider>
      </I18nProvider>
    );

    test('Verify the skeleton is replaced with texts when the provider loads', () => {
      const { queryByRole, queryByText, rerender } = baseRender(renderWithTexts('en', undefined));

      expect(queryByRole('img', { name: 'Loading…' })).not.toBeNull();
      expect(queryByText(PRICE_TITLE)).toBeNull();

      rerender(renderWithTexts('en', LimitsTexts));

      expect(queryByRole('img', { name: 'Loading…' })).toBeNull();
      expect(queryByText(PRICE_TITLE)).not.toBeNull();
    });

    test('Verify texts follow the language change', () => {
      const { queryByText, rerender } = baseRender(renderWithTexts('en', LimitsTexts));

      expect(queryByText(PRICE_TITLE)).not.toBeNull();

      rerender(renderWithTexts('de', LimitsTexts));

      expect(queryByText(PRICE_TITLE)).toBeNull();
      expect(queryByText('Gebühr heute: $100 (einschl. USt)')).not.toBeNull();
    });
  });

  describe('locale=de', () => {
    const renderDe = (props: Partial<React.ComponentProps<typeof SeamlessPurchaseNotice>> = {}) =>
      render(<SeamlessPurchaseNotice {...purchaseProps} {...props} />, { locale: 'de' });

    test('Verify price and name are substituted into the translated texts', () => {
      const { getByText } = renderDe();

      expect(getByText('Gebühr heute: $100 (einschl. USt)')).toBeTruthy();
      expect(getByText('Durch Klick auf die Schaltfläche stimmen Sie zu, SuperApp für $100 Ihrem Abonnement hinzuzufügen.')).toBeTruthy();
    });

    test('Verify the tax link is rendered inside the translated price details', async () => {
      const { getByRole, findByRole } = renderDe();

      fireEvent.click(getByRole('button', { name: 'So berechnen wir den heutigen Betrag' }));

      expect(await findByRole('link', { name: 'Steuern' })).toHaveAttribute('href', 'https://www.semrush.com/kb/251-taxes-collected');
    });

    test('Verify the bold part of the translated processing description', () => {
      const { container } = renderDe({ state: 'processing' });

      expect(getDescription(container).querySelector('b')?.textContent).toBe('15 bis 45 Sekunden');
    });
  });
});

describe('SeamlessPurchaseNotice.ResultModal', () => {
  beforeEach(ignoreMissingTranslations);
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  test('Verify Contact support leads to supportLink or to the default support page', () => {
    const custom = render(
      <SeamlessPurchaseNotice.ResultModal state='error' ctaAction={() => {}} supportLink='https://example.com/support' visible />,
    );

    expect(custom.getByRole('link', { name: 'Contact support' }).getAttribute('href')).toBe('https://example.com/support');
    custom.unmount();

    const fallback = render(<SeamlessPurchaseNotice.ResultModal state='error' ctaAction={() => {}} visible />);

    expect(fallback.getByRole('link', { name: 'Contact support' }).getAttribute('href')).toBe('https://www.semrush.com/kb/support/');
  });
});
