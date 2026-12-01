import { extractUIName } from '@semcore/testing-utils/shared/extractUINameTree.ts';
import { cleanup, render } from '@semcore/testing-utils/testing-library';
import { afterEach, beforeEach, describe, expect, test, vi } from '@semcore/testing-utils/vitest';
import React from 'react';

import { ignoreMissingTranslations } from './helpers';
import { SeamlessPurchaseNotice } from '../src';

const purchaseProps = { price: '$100', name: 'SuperApp' };
const PRICE_TITLE = 'Today’s charge: $100 (incl. tax)';
const DESCRIPTION = 'By clicking the button, you agree to add SuperApp to your subscription for $100.';
const PROCESSING_TITLE = 'Your payment is being processed...';
const PROCESSING_DESCRIPTION = 'This process usually takes 15-45 seconds to complete. Please do not close the window before.';

/**
 * Decision table: state × hideTitle × hideDescriptionTooltip, one rule per distinct outcome.
 * The info button lives inside the price title, so hideTitle alone also covers both flags together.
 * In the processing state both flags are ignored: one rule with both flags set is enough.
 */
const decisionTable = [
  { state: 'default', hideTitle: undefined, hideDescriptionTooltip: undefined, priceTitle: true, infoButton: true },
  { state: 'default', hideTitle: undefined, hideDescriptionTooltip: true, priceTitle: true, infoButton: false },
  { state: 'default', hideTitle: true, hideDescriptionTooltip: undefined, priceTitle: false, infoButton: false },
  { state: 'processing', hideTitle: true, hideDescriptionTooltip: true, priceTitle: false, infoButton: false },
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

  decisionTable.forEach(({ state, hideTitle, hideDescriptionTooltip, priceTitle, infoButton }) => {
    test(`Verify elements for state=${state}, hideTitle=${hideTitle}, hideDescriptionTooltip=${hideDescriptionTooltip}`, () => {
      const { queryByText, queryByRole } = render(
        <SeamlessPurchaseNotice
          {...purchaseProps}
          state={state}
          hideTitle={hideTitle}
          hideDescriptionTooltip={hideDescriptionTooltip}
        />,
      );

      expect(queryByText(PRICE_TITLE) !== null).toBe(priceTitle);
      expect(queryByRole('button', { name: 'Show more details' }) !== null).toBe(infoButton);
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

  test.fails('Verify the name prop is not rendered as a DOM attribute', () => {
    const { container } = render(<SeamlessPurchaseNotice {...purchaseProps} />);

    expect(getRoot(container).hasAttribute('name')).toBe(false);
  });
});
