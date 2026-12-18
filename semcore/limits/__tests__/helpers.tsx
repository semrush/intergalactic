import { LimitsMFProvider } from '@semcore/limits-mf-provider';
import { fireEvent, render } from '@semcore/testing-utils/testing-library';
import type { RenderResult, CustomRenderOptions } from '@semcore/testing-utils/testing-library';
import { expect, vi } from '@semcore/testing-utils/vitest';
import React from 'react';

import { LimitsProvider } from '../src';

export const limitsRender = (
  ui: React.ReactElement,
  options?: CustomRenderOptions,
): RenderResult => {
  return render(ui, {
    wrapper: ({ children }: { children: React.ReactNode }) => {
      return (
        <LimitsProvider value={LimitsMFProvider}>
          {children}
        </LimitsProvider>
      );
    },
    ...options,
  });
};

/** formatjs reports a missing translation through console.error, which overflows the jsdom console; translations have their own test. */
export const ignoreMissingTranslations = () => {
  const consoleError = console.error;
  vi.spyOn(console, 'error').mockImplementation((...args) => {
    if (String(args[0]).includes('MISSING_TRANSLATION')) return;
    consoleError(...args);
  });
};

export const getMeter = (container: HTMLElement) => {
  const meter = container.querySelector<HTMLElement>('[role="meter"]');
  expect(meter).not.toBeNull();

  return meter!;
};

export const getRoot = (container: HTMLElement) => getMeter(container).parentElement!;
export const getFill = (container: HTMLElement) => getMeter(container).firstElementChild as HTMLElement;
export const getCounter = (container: HTMLElement) => getRoot(container).firstElementChild!.lastElementChild!;

export const getFilledValue = (container: HTMLElement) => {
  const match = getFill(container).getAttribute('style')?.match(/--filled-value[\w-]*:\s*([^;]+)/);
  expect(match).not.toBeNull();

  return Number(match![1]);
};

export const noticeProps = {
  title: 'Title',
  description: 'Description',
  primaryCta: { text: 'Start free 7-day trial', action: () => {} },
};

export const getRegion = (container: HTMLElement) => container.firstElementChild as HTMLElement;

type ActionCta = { text: string; action: () => void; disabled?: boolean };

/**
 * Renders the component twice, with only the primary and then only the secondary CTA disabled:
 * the disabled one is a disabled button that does not call its action, the other one stays enabled.
 */
export const expectOnlyDisabledCtaIsBlocked = (
  renderCtas: (primaryCta: ActionCta, secondaryCta: ActionCta) => RenderResult,
) => {
  for (const disabled of ['Primary', 'Secondary']) {
    const actions = { Primary: vi.fn(), Secondary: vi.fn() };
    const { getByRole, unmount } = renderCtas(
      { text: 'Primary', action: actions.Primary, disabled: disabled === 'Primary' },
      { text: 'Secondary', action: actions.Secondary, disabled: disabled === 'Secondary' },
    );
    const enabled = disabled === 'Primary' ? 'Secondary' : 'Primary';

    expect(getByRole('button', { name: disabled }), disabled).toHaveProperty('disabled', true);
    expect(getByRole('button', { name: enabled }), enabled).toHaveProperty('disabled', false);

    fireEvent.click(getByRole('button', { name: disabled }));
    fireEvent.click(getByRole('button', { name: enabled }));

    expect(actions[disabled as 'Primary'], disabled).not.toHaveBeenCalled();
    expect(actions[enabled as 'Primary'], enabled).toHaveBeenCalledTimes(1);
    unmount();
  }
};

const seamlessPurchase = { price: '$99', name: 'Guru' };

/**
 * With the seamless purchase notice, the primary CTA stays disabled until the texts provider is loaded,
 * so the charge is never hidden behind a skeleton. `disabled` of the CTA itself is kept in both directions.
 */
export const expectPrimaryCtaWaitsForPurchaseTexts = (
  renderUi: (primaryCta: ActionCta, purchase?: typeof seamlessPurchase) => React.ReactElement,
) => {
  const action = vi.fn();
  const primaryCta = { text: 'Primary', action };
  const ui = (provider: typeof LimitsMFProvider | undefined, cta: ActionCta, withPurchase = true) => (
    <LimitsProvider value={provider}>{renderUi(cta, withPurchase ? seamlessPurchase : undefined)}</LimitsProvider>
  );
  const { getByRole, rerender, unmount } = render(ui(undefined, primaryCta));
  const primary = () => getByRole('button', { name: 'Primary' });

  expect(primary(), 'texts are not loaded').toHaveProperty('disabled', true);
  fireEvent.click(primary());
  expect(action, 'texts are not loaded').not.toHaveBeenCalled();

  rerender(ui(LimitsMFProvider, primaryCta));
  expect(primary(), 'texts are loaded').toHaveProperty('disabled', false);
  fireEvent.click(primary());
  expect(action, 'texts are loaded').toHaveBeenCalledTimes(1);

  rerender(ui(undefined, primaryCta, false));
  expect(primary(), 'no seamless purchase').toHaveProperty('disabled', false);

  rerender(ui(undefined, { ...primaryCta, disabled: false }));
  expect(primary(), 'disabled: false, texts are not loaded').toHaveProperty('disabled', true);

  rerender(ui(LimitsMFProvider, { ...primaryCta, disabled: true }));
  expect(primary(), 'disabled: true, texts are loaded').toHaveProperty('disabled', true);
  unmount();
};
