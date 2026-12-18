import { I18nProvider } from '@semcore/core/lib/utils/enhances/WithI18n';
import { LimitsMFProvider } from '@semcore/limits-mf-provider';
import { extractUIName } from '@semcore/testing-utils/shared/extractUINameTree.ts';
import { cleanup, fireEvent, render } from '@semcore/testing-utils/testing-library';
import { afterEach, beforeEach, describe, expect, test, vi } from '@semcore/testing-utils/vitest';
import React from 'react';

import { ignoreMissingTranslations, limitsRender } from './helpers';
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
    const { container } = limitsRender(<SeamlessPurchaseNotice {...purchaseProps} />);

    expect(extractUIName(container)).toMatchSnapshot();
  });

  test('Verify ref, className, style, id and data-testid reach the root element', () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = limitsRender(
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
      const { queryByText, queryByRole } = limitsRender(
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
    const { container, unmount } = limitsRender(<SeamlessPurchaseNotice {...purchaseProps} state='processing' />);

    expect(getDescription(container).textContent).toBe(PROCESSING_DESCRIPTION);
    unmount();

    const custom = limitsRender(<SeamlessPurchaseNotice {...purchaseProps} state='processing' processingDescription='Usually takes a minute' />);

    expect(getDescription(custom.container).textContent).toBe('Usually takes a minute');
  });

  test('Verify the name prop is not rendered as a DOM attribute in both states', () => {
    const { container, unmount } = limitsRender(<SeamlessPurchaseNotice {...purchaseProps} />);

    expect(getRoot(container).hasAttribute('name')).toBe(false);
    unmount();

    const processing = limitsRender(<SeamlessPurchaseNotice {...purchaseProps} state='processing' />);

    expect(getRoot(processing.container).hasAttribute('name')).toBe(false);
  });

  describe('locale=de', () => {
    const renderDe = (props: Partial<React.ComponentProps<typeof SeamlessPurchaseNotice>> = {}) =>
      limitsRender(<SeamlessPurchaseNotice {...purchaseProps} {...props} />, { locale: 'de' });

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

  /** Screenshots cover each loading state; here the provider arrives after the modal is open, and the modal must update. */
  const loadingTable = [
    {
      state: 'success',
      cta: 'Got it',
      modal: <SeamlessPurchaseNotice.ResultModal state='success' title='Guru is added' description='Enjoy' ctaAction={() => {}} visible />,
      providerTexts: [],
    },
    {
      state: 'error',
      cta: 'Try again',
      modal: <SeamlessPurchaseNotice.ResultModal state='error' ctaAction={() => {}} visible />,
      providerTexts: ['Something went wrong', 'Contact support'],
    },
  ] as const;

  loadingTable.forEach(({ state, cta, modal, providerTexts }) => {
    test(`Verify state=${state} shows the CTA and provider texts when the texts provider is loaded later`, () => {
      const { queryByRole, getByRole, getByText, rerender } = render(<LimitsProvider value={undefined}>{modal}</LimitsProvider>);

      expect(queryByRole('button', { name: cta })).toBeNull();

      rerender(<LimitsProvider value={LimitsMFProvider}>{modal}</LimitsProvider>);

      expect(getByRole('button', { name: cta })).toBeTruthy();
      providerTexts.forEach((text) => expect(getByText(text), text).toBeTruthy());
    });
  });

  test('Verify Contact support leads to supportLink or to the default support page', () => {
    const custom = limitsRender(
      <SeamlessPurchaseNotice.ResultModal state='error' ctaAction={() => {}} supportLink='https://example.com/support' visible />,
    );

    expect(custom.getByRole('link', { name: 'Contact support' }).getAttribute('href')).toBe('https://example.com/support');
    custom.unmount();

    const fallback = limitsRender(<SeamlessPurchaseNotice.ResultModal state='error' ctaAction={() => {}} visible />);

    expect(fallback.getByRole('link', { name: 'Contact support' }).getAttribute('href')).toBe('https://www.semrush.com/kb/support/');
  });
});
